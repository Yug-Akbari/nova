require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const axios = require('axios');
const crypto = require('crypto');
const fs = require('fs').promises;
const fsSync = require('fs');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();

app.set('trust proxy', true);

const IS_CONTAINER = fsSync.existsSync('/.dockerenv') ||
  process.env.CONTAINER === 'true' ||
  process.env.PTERODACTYL === 'true';

if (IS_CONTAINER) {
  console.log('⚠️  Running in container environment');
}

app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(bodyParser.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token', 'X-Requested-With']
}));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true,
  message: { error: 'Too many login attempts' }
});

const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true,
  message: { error: 'Too many registration attempts' }
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true,
  message: { error: 'Too many requests' }
});

const PORT = process.env.PORT || 25589;
const JWT_SECRET = process.env.JWT_SECRET || 'blizzard_secret_ultra_secure_2024';

const PTERO_URL = (process.env.PTERO_URL || '').replace(/\/$/, '');
const PTERO_APP_KEY = process.env.PTERO_APP_KEY || process.env.PTERO_API_KEY || '';
const PTERO_CLIENT_KEY = process.env.PTERO_CLIENT_KEY || '';

// Pterodactyl Panel Configuration
const EGG_ID = parseInt(process.env.EGG_ID) || 2;
const LOCATION_ID = parseInt(process.env.LOCATION_ID) || 1;
const NODE_ID = parseInt(process.env.NODE_ID) || 1;
const NEST_ID = parseInt(process.env.NEST_ID) || 1;

const CASHFREE_APP_ID = process.env.CASHFREE_APP_ID || '';
const CASHFREE_SECRET_KEY = process.env.CASHFREE_SECRET_KEY || '';
const CASHFREE_BASE_URL = process.env.CASHFREE_BASE_URL || 'https://sandbox.cashfree.com/pg';
const CASHFREE_API_VERSION = process.env.CASHFREE_API_VERSION || '2023-08-01';

const CASHFREE_HEADERS = {
  'x-client-id': CASHFREE_APP_ID,
  'x-client-secret': CASHFREE_SECRET_KEY,
  'x-api-version': CASHFREE_API_VERSION,
  'Content-Type': 'application/json'
};

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const SERVERS_TO_USERS_FILE = path.join(DATA_DIR, 'serversToUsers.json');

async function ensureDataFiles() {
  try {
    if (!fsSync.existsSync(DATA_DIR)) {
      fsSync.mkdirSync(DATA_DIR, { recursive: true });
    }

    const files = [
      { path: USERS_FILE, name: 'users.json' },
      { path: ORDERS_FILE, name: 'orders.json' },
      { path: SERVERS_TO_USERS_FILE, name: 'serversToUsers.json' }
    ];

    for (const file of files) {
      if (!fsSync.existsSync(file.path)) {
        fsSync.writeFileSync(file.path, '{}', 'utf8');
      }
    }

    console.log('✓ Data files initialized');
  } catch (error) {
    console.error('❌ Error creating data files:', error);
  }
}

ensureDataFiles();

async function readJSON(file, fallback = {}) {
  try {
    const txt = fsSync.readFileSync(file, 'utf8');
    return JSON.parse(txt || '{}');
  } catch (e) {
    return fallback;
  }
}

async function writeJSON(file, obj) {
  try {
    fsSync.writeFileSync(file, JSON.stringify(obj, null, 2), 'utf8');
  } catch (error) {
    console.error(`Error writing ${path.basename(file)}:`, error.message);
  }
}

function genUid() {
  return crypto.randomBytes(8).toString('hex');
}

function now() {
  return Date.now();
}

async function pteroRequest(method, endpoint, data = {}, useClientKey = false) {
  if (!PTERO_URL) {
    throw new Error('Pterodactyl URL not configured');
  }

  const apiKey = useClientKey ? PTERO_CLIENT_KEY : PTERO_APP_KEY;

  if (!apiKey) {
    const keyType = useClientKey ? 'Client' : 'Application';
    throw new Error(`Pterodactyl ${keyType} API key not configured`);
  }

  const url = `${PTERO_URL}${endpoint}`;
  const headers = {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  try {
    return await axios({ method, url, headers, data, timeout: 20000 });
  } catch (error) {
    console.error(`[Pterodactyl] ${method} ${endpoint} failed:`, error.response?.data || error.message);
    throw error;
  }
}

let plans = {};

async function loadPlans() {
  try {
    const plansPath = path.join(__dirname, 'public', 'plans.json');
    const txt = fsSync.readFileSync(plansPath, 'utf8');
    const allPlans = JSON.parse(txt);

    plans = {};
    for (const key in allPlans) {
      if (!key.startsWith('_')) {
        plans[key] = allPlans[key];
      }
    }

    console.log('✓ Loaded plans:', Object.keys(plans).join(', '));
  } catch (e) {
    console.warn('⚠️  plans.json missing');
  }
}

loadPlans();

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'NO_TOKEN' });
  }

  const token = header.split(' ')[1];
  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ error: 'INVALID_TOKEN' });
  }
};

app.use((req, res, next) => {
  if (req.body) {
    for (const key in req.body) {
      if (typeof req.body[key] === 'string') {
        req.body[key] = req.body[key].trim();
        req.body[key] = req.body[key].replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      }
    }
  }
  next();
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    pterodactyl: PTERO_URL ? 'configured' : 'missing',
    pterodactylAppKey: PTERO_APP_KEY ? 'present' : 'missing',
    pterodactylClientKey: PTERO_CLIENT_KEY ? 'present' : 'missing',
    cashfree: CASHFREE_APP_ID ? 'configured' : 'missing',
    plans: Object.keys(plans).length
  });
});

app.post('/api/register', registerLimiter, async (req, res) => {
  try {
    const { email, password, fullName } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password too short' });
    }

    const users = await readJSON(USERS_FILE);

    if (users[email]) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    let pterodactylUserId = null;

    try {
      console.log('[Registration] Creating Pterodactyl user for:', email);

      const pteroUserData = {
        email: email,
        username: email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '') + Math.random().toString(36).substr(2, 4),
        first_name: fullName.split(' ')[0] || 'User',
        last_name: fullName.split(' ').slice(1).join(' ') || 'Account',
        password: password
      };

      const pteroResponse = await pteroRequest('post', '/api/application/users', pteroUserData, false);
      pterodactylUserId = pteroResponse.data.attributes.id;

      console.log('✓ Pterodactyl user created with ID:', pterodactylUserId);

    } catch (pteroError) {
      console.error('[Registration] Pterodactyl user creation failed:', pteroError.response?.data || pteroError.message);

      if (pteroError.response?.status === 422) {
        try {
          const existingUsers = await pteroRequest('get', `/api/application/users?filter[email]=${email}`, {}, false);
          if (existingUsers.data.data.length > 0) {
            pterodactylUserId = existingUsers.data.data[0].attributes.id;
            console.log('✓ Found existing Pterodactyl user ID:', pterodactylUserId);
          }
        } catch (findError) {
          console.error('[Registration] Could not find existing Pterodactyl user');
        }
      }

      console.warn('⚠️  Continuing registration without Pterodactyl user');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    users[email] = {
      email,
      fullName,
      password: hashedPassword,
      createdAt: now(),
      servers: {},
      pterodactylUserId: pterodactylUserId
    };

    await writeJSON(USERS_FILE, users);

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '30d' });

    console.log('✓ User registered:', email);
    res.json({
      success: true,
      idToken: token,
      pterodactylUserId: pterodactylUserId
    });

  } catch (error) {
    console.error('[Register]:', error);
    res.status(500).json({ error: 'Registration failed', message: error.message });
  }
});

app.post('/api/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing credentials' });
    }

    const users = await readJSON(USERS_FILE);
    const user = users[email];

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '30d' });

    console.log('✓ User logged in:', email);
    res.json({
      success: true,
      idToken: token,
      user: { email: user.email, fullName: user.fullName }
    });

  } catch (error) {
    console.error('[Login]:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/user-servers', authMiddleware, async (req, res) => {
  try {
    const users = await readJSON(USERS_FILE);
    const user = users[req.auth.email];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log('[Get Servers] User:', req.auth.email, 'Servers:', Object.keys(user.servers || {}).length);

    res.json({ success: true, servers: user.servers || {} });
  } catch (error) {
    console.error('[Get Servers]:', error);
    res.status(500).json({ error: 'Failed to fetch servers' });
  }
});

app.get('/api/panel-login', authMiddleware, async (req, res) => {
  try {
    const users = await readJSON(USERS_FILE);
    const user = users[req.auth.email];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      panelUrl: PTERO_URL,
      email: user.email,
      hasAccount: !!user.pterodactylUserId,
      pterodactylUserId: user.pterodactylUserId
    });

  } catch (error) {
    console.error('[Panel Login]:', error);
    res.status(500).json({ error: 'Failed to get panel info' });
  }
});

app.post('/api/create-order', authMiddleware, apiLimiter, async (req, res) => {
  try {
    const { planId, amount, type, targetServerId } = req.body;
    const email = req.auth.email;

    if (!planId || !amount) {
      return res.status(400).json({ error: 'Missing planId or amount' });
    }

    const plan = plans[planId];
    if (!plan) {
      return res.status(400).json({ error: 'Invalid plan' });
    }

    const orderId = `order_${genUid()}`;
    const orderAmount = parseFloat(amount);

    const protocol = req.protocol;
    const host = req.get('host');
    const returnUrl = `${protocol}://${host}/payment-success.html?orderId=${orderId}`;

    const cashfreeOrder = {
      order_id: orderId,
      order_amount: orderAmount,
      order_currency: 'INR',
      customer_details: {
        customer_id: email.replace(/[@.]/g, '_').substring(0, 50),
        customer_email: email,
        customer_phone: '9999999999'
      },
      order_meta: {
        return_url: returnUrl
      }
    };

    const response = await axios.post(
      `${CASHFREE_BASE_URL}/orders`,
      cashfreeOrder,
      { headers: CASHFREE_HEADERS, timeout: 30000 }
    );

    const orders = await readJSON(ORDERS_FILE);
    orders[orderId] = {
      orderId,
      email,
      planId,
      amount: orderAmount,
      type: type || 'purchase',
      targetServerId: targetServerId || null,
      status: 'pending',
      createdAt: now(),
      cashfreeOrderId: response.data.order_id
    };

    await writeJSON(ORDERS_FILE, orders);

    res.json({
      success: true,
      orderId,
      payment_session_id: response.data.payment_session_id,
      order_id: response.data.order_id
    });

  } catch (error) {
    console.error('[Create Order]:', error.message);
    res.status(500).json({ error: 'Order creation failed', message: error.message });
  }
});

app.get('/api/test-payment-system', async (req, res) => {
  try {
    // Test 1: Check Cashfree configuration
    const cashfreeTest = {
      baseUrl: CASHFREE_BASE_URL,
      appId: CASHFREE_APP_ID ? 'configured' : 'missing',
      secretKey: CASHFREE_SECRET_KEY ? 'configured' : 'missing',
      apiVersion: CASHFREE_API_VERSION
    };

    // Test 2: Check if we can read orders file
    let ordersTest = 'failed';
    try {
      const orders = await readJSON(ORDERS_FILE);
      ordersTest = `success - ${Object.keys(orders).length} orders found`;
    } catch (error) {
      ordersTest = `failed - ${error.message}`;
    }

    // Test 3: Check if we can read users file
    let usersTest = 'failed';
    try {
      const users = await readJSON(USERS_FILE);
      usersTest = `success - ${Object.keys(users).length} users found`;
    } catch (error) {
      usersTest = `failed - ${error.message}`;
    }

    // Test 4: Check plans
    const plansTest = `${Object.keys(plans).length} plans loaded: ${Object.keys(plans).join(', ')}`;

    res.json({
      success: true,
      tests: {
        cashfree: cashfreeTest,
        orders: ordersTest,
        users: usersTest,
        plans: plansTest
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.get('/api/debug-payment/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;

    console.log('[Debug Payment] Checking order:', orderId);

    // Check if order exists
    const orders = await readJSON(ORDERS_FILE);
    const order = orders[orderId];

    if (!order) {
      return res.json({
        success: false,
        error: 'Order not found',
        orderId,
        availableOrders: Object.keys(orders)
      });
    }

    // Check Cashfree status
    let cashfreeStatus = null;
    let cashfreeError = null;

    try {
      const response = await axios.get(
        `${CASHFREE_BASE_URL}/orders/${order.cashfreeOrderId}`,
        { headers: CASHFREE_HEADERS }
      );
      cashfreeStatus = response.data;
    } catch (error) {
      cashfreeError = error.message;
    }

    res.json({
      success: true,
      order,
      cashfreeStatus,
      cashfreeError,
      cashfreeConfig: {
        baseUrl: CASHFREE_BASE_URL,
        appId: CASHFREE_APP_ID ? 'present' : 'missing',
        secretKey: CASHFREE_SECRET_KEY ? 'present' : 'missing'
      }
    });

  } catch (error) {
    console.error('[Debug Payment] Error:', error);
    res.status(500).json({
      success: false,
      error: 'Debug failed',
      message: error.message
    });
  }
});

app.get('/api/confirm-payment', async (req, res) => {
  try {
    const { orderId } = req.query;

    console.log('[Confirm Payment] Request for:', orderId);

    if (!orderId) {
      return res.status(400).json({ error: 'Order ID required' });
    }

    const orders = await readJSON(ORDERS_FILE);
    const order = orders[orderId];

    console.log('[Confirm Payment] Order found:', !!order);
    console.log('[Confirm Payment] Order status:', order?.status);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.status === 'completed') {
      console.log('[Confirm Payment] Already completed, server:', order.serverId);
      return res.json({
        success: true,
        status: 'completed',
        serverId: order.serverId
      });
    }

    console.log('[Confirm Payment] Checking with Cashfree...');

    const response = await axios.get(
      `${CASHFREE_BASE_URL}/orders/${order.cashfreeOrderId}`,
      { headers: CASHFREE_HEADERS }
    );

    const paymentStatus = response.data.order_status;
    console.log('[Confirm Payment] Cashfree status:', paymentStatus);

    if (paymentStatus === 'PAID') {
      console.log('[Confirm Payment] Payment confirmed! Creating server...');

      const plan = plans[order.planId];
      const users = await readJSON(USERS_FILE);
      const user = users[order.email];

      if (user && plan) {
        try {
          const serverId = await createPterodactylServer(order.email, plan);

          if (serverId) {
            if (!user.servers) user.servers = {};

            user.servers[serverId] = {
              id: serverId,
              name: `${plan.displayName || plan.name} Server`,
              planId: order.planId,
              status: 'active',
              createdAt: now(),
              expiry: now() + (30 * 24 * 60 * 60 * 1000)
            };

            await writeJSON(USERS_FILE, users);

            order.status = 'completed';
            order.serverId = serverId;
            await writeJSON(ORDERS_FILE, orders);

            console.log('[Confirm Payment] ✓ Server created and saved:', serverId);

            return res.json({ success: true, serverId });
          }
        } catch (serverError) {
          console.error('[Confirm Payment] Server creation failed:', serverError.message);

          // Mark payment as completed but server creation failed
          order.status = 'payment_confirmed_server_failed';
          order.error = serverError.message;
          await writeJSON(ORDERS_FILE, orders);

          return res.json({
            success: false,
            error: 'Payment confirmed but server creation failed. Please contact support.',
            status: 'payment_confirmed_server_failed',
            details: serverError.message
          });
        }
      } else {
        console.error('[Confirm Payment] User or plan not found:', { userExists: !!user, planExists: !!plan });
        return res.json({
          success: false,
          error: 'User or plan not found',
          status: 'user_or_plan_missing'
        });
      }
    }

    console.log('[Confirm Payment] Still processing...');
    res.json({ success: false, status: 'processing' });

  } catch (error) {
    console.error('[Confirm Payment] Error:', error.message);
    res.status(500).json({ error: 'Payment confirmation failed', message: error.message });
  }
});

app.post('/api/server-power', authMiddleware, async (req, res) => {
  try {
    const { serverId, action } = req.body;

    if (!['start', 'stop', 'restart', 'kill'].includes(action)) {
      return res.status(400).json({ error: 'Invalid action' });
    }

    const users = await readJSON(USERS_FILE);
    const user = users[req.auth.email];

    if (!user?.servers[serverId]) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await pteroRequest('post', `/api/client/servers/${serverId}/power`, {
      signal: action
    }, true);

    console.log(`✓ Power action ${action} sent for server ${serverId}`);
    res.json({ success: true });

  } catch (error) {
    console.error('[Server Power]:', error);
    res.status(500).json({ error: 'Power action failed', message: error.message });
  }
});

app.get('/api/server-websocket/:serverId', authMiddleware, async (req, res) => {
  try {
    const { serverId } = req.params;

    const users = await readJSON(USERS_FILE);
    const user = users[req.auth.email];

    if (!user?.servers[serverId]) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const response = await pteroRequest('get', `/api/client/servers/${serverId}/websocket`, {}, true);
    res.json({ success: true, data: response.data });

  } catch (error) {
    console.error('[Websocket]:', error);
    res.status(500).json({ error: 'Failed to get websocket', message: error.message });
  }
});

async function createPterodactylServer(userEmail, plan) {
  try {
    console.log('[Pterodactyl] Creating server for:', userEmail);

    const users = await readJSON(USERS_FILE);
    const user = users[userEmail];
    let pterodactylUserId = user?.pterodactylUserId || 1;

    console.log('[Pterodactyl] Using Pterodactyl user ID:', pterodactylUserId);

    const environment = {
      SERVER_JARFILE: 'server.jar',
      MINECRAFT_VERSION: 'latest',
      BUILD_NUMBER: 'latest',
      SERVER_VERSION: 'latest',
      VANILLA_VERSION: 'latest',
      FORGE_VERSION: 'recommended',
      PAPER_VERSION: 'latest',
      SPIGOT_VERSION: 'latest',
      PURPUR_VERSION: 'latest',
      BUNGEECORD_VERSION: 'latest',
      VELOCITY_VERSION: 'latest',
      FABRIC_VERSION: 'latest',
      QUILT_VERSION: 'latest',
      MOHIST_VERSION: 'latest',
      CATSERVER_VERSION: 'latest',
      MAGMA_VERSION: 'latest',
      DL_PATH: 'https://launcher.mojang.com/v1/objects',
      MAX_PLAYERS: '20',
      SERVER_PORT: '25565',
      MEMORY_OVERHEAD: '512',
      STARTUP_DONE_REGEX: ')! For help, type "help"'
    };

    const serverData = {
      name: `${userEmail.split('@')[0]}-${plan.name}-${Date.now()}`.substring(0, 40),
      user: pterodactylUserId,
      egg: EGG_ID,
      docker_image: 'ghcr.io/pterodactyl/yolks:java_17',
      startup: 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}',
      environment: environment,
      limits: {
        memory: (plan.resources?.ram?.amount || 2) * 1024,
        swap: 0,
        disk: (plan.resources?.storage?.amount || 20) * 1024,
        io: 500,
        cpu: plan.resources?.cpu?.percentage || 100
      },
      feature_limits: {
        databases: plan.resources?.databases || 1,
        backups: plan.resources?.backups?.retention || 3,
        allocations: 1
      },
      deploy: {
        locations: [LOCATION_ID],
        dedicated_ip: false,
        port_range: []
      }
    };

    const response = await pteroRequest('post', '/api/application/servers', serverData, false);
    const serverId = response.data.attributes.identifier;

    console.log(`✓ Server created: ${serverId} for Pterodactyl user: ${pterodactylUserId}`);
    return serverId;

  } catch (error) {
    console.error('[Create Server Error]:', error.response?.data || error.message);
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  ✗ ${err.detail}`);
      });
    }
    throw new Error(error.response?.data?.errors?.[0]?.detail || error.message);
  }
}

// Nova Nodes - Server Creation Endpoint
app.post('/api/servers/create', authMiddleware, apiLimiter, async (req, res) => {
  try {
    const { name, version, type, config } = req.body;

    // Validate input
    if (!name || !config) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Validate configuration
    const { ram, cpu, storage, players } = config;
    if (!ram || !cpu || !storage || !players) {
      return res.status(400).json({ error: 'Invalid server configuration' });
    }

    console.log(`[Nova Nodes] Creating server for ${req.auth.email}:`, { name, version, type, config });

    // Create custom plan based on configuration
    const customPlan = {
      name: 'custom',
      resources: {
        ram: { amount: ram },
        cpu: { percentage: cpu * 25 }, // 25% per core
        storage: { amount: storage },
        databases: 2,
        backups: { retention: 5 }
      }
    };

    // Create server in Pterodactyl
    const serverId = await createNovaNodesServer(req.auth.email, name, version, type, customPlan);

    // Update user data
    const users = await readJSON(USERS_FILE);
    const user = users[req.auth.email];

    if (!user.servers) {
      user.servers = {};
    }

    user.servers[serverId] = {
      id: serverId,
      name: name,
      plan: 'custom',
      version: version,
      type: type,
      config: config,
      createdAt: Date.now(),
      status: 'installing',
      ip: 'Configuring...',
      port: 25565
    };

    await writeJSON(USERS_FILE, users);

    // Update server-to-user mapping
    const serversToUsers = await readJSON(SERVERS_TO_USERS_FILE);
    serversToUsers[serverId] = req.auth.email;
    await writeJSON(SERVERS_TO_USERS_FILE, serversToUsers);

    console.log(`✓ [Nova Nodes] Server ${serverId} created successfully for ${req.auth.email}`);

    res.json({
      success: true,
      serverId: serverId,
      message: 'Server deployment initiated',
      estimatedTime: '60 seconds',
      ip: 'Configuring...',
      port: 25565
    });

  } catch (error) {
    console.error('[Nova Nodes Server Creation]:', error);
    res.status(500).json({
      error: 'Server creation failed',
      message: error.message
    });
  }
});

// Enhanced server creation function for Nova Nodes
async function createNovaNodesServer(userEmail, serverName, version, serverType, plan) {
  try {
    console.log('[Nova Nodes] Creating Pterodactyl server:', { userEmail, serverName, version, serverType });

    const users = await readJSON(USERS_FILE);
    const user = users[userEmail];
    let pterodactylUserId = user?.pterodactylUserId || 1;

    // Enhanced environment variables based on server type and version
    const environment = {
      SERVER_JARFILE: 'server.jar',
      MINECRAFT_VERSION: version || 'latest',
      BUILD_NUMBER: 'latest',
      SERVER_VERSION: version || 'latest',
      VANILLA_VERSION: version || 'latest',
      FORGE_VERSION: version || 'recommended',
      PAPER_VERSION: version || 'latest',
      SPIGOT_VERSION: version || 'latest',
      PURPUR_VERSION: version || 'latest',
      FABRIC_VERSION: version || 'latest',
      DL_PATH: 'https://launcher.mojang.com/v1/objects',
      MAX_PLAYERS: plan.resources?.players || '20',
      SERVER_PORT: '25565',
      MEMORY_OVERHEAD: '512',
      STARTUP_DONE_REGEX: ')! For help, type "help"',
      // Nova Nodes specific
      SERVER_TYPE: serverType || 'paper',
      AUTO_UPDATE: 'true',
      ENABLE_RCON: 'true',
      RCON_PASSWORD: 'nova' + Math.random().toString(36).substring(7)
    };

    // Adjust startup command based on server type
    let startupCommand = 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}';

    if (serverType === 'fabric') {
      startupCommand = 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar fabric-server-launch.jar nogui';
    } else if (serverType === 'forge') {
      startupCommand = 'java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar forge-server.jar nogui';
    }

    const serverData = {
      name: serverName.substring(0, 40),
      user: pterodactylUserId,
      egg: EGG_ID,
      docker_image: 'ghcr.io/pterodactyl/yolks:java_17',
      startup: startupCommand,
      environment: environment,
      limits: {
        memory: (plan.resources?.ram?.amount || 2) * 1024,
        swap: 0,
        disk: (plan.resources?.storage?.amount || 20) * 1024,
        io: 500,
        cpu: plan.resources?.cpu?.percentage || 100
      },
      feature_limits: {
        databases: plan.resources?.databases || 2,
        backups: plan.resources?.backups?.retention || 5,
        allocations: 1
      },
      deploy: {
        locations: [LOCATION_ID],
        dedicated_ip: false,
        port_range: []
      }
    };

    const response = await pteroRequest('post', '/api/application/servers', serverData, false);
    const serverId = response.data.attributes.identifier;

    console.log(`✓ [Nova Nodes] Server created: ${serverId} (${serverType} ${version})`);
    return serverId;

  } catch (error) {
    console.error('[Nova Nodes Create Server Error]:', error.response?.data || error.message);
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  ✗ ${err.detail}`);
      });
    }
    throw new Error(error.response?.data?.errors?.[0]?.detail || error.message);
  }
}

app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'nova-nodes-pro.html')));
app.get('/nova-nodes-pro', (req, res) => res.sendFile(path.join(__dirname, 'public', 'nova-nodes-pro.html')));
app.get('/nova-nodes-pro.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'nova-nodes-pro.html')));
app.get('/luxen', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/index.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/nova-nodes', (req, res) => res.sendFile(path.join(__dirname, 'public', 'nova-nodes.html')));
app.get('/nova-nodes.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'nova-nodes.html')));
app.get('/login.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/login-modern.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login-modern.html')));
app.get('/register.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'register.html')));
app.get('/my-server.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'my-server.html')));
app.get('/payment-success.html', (req, res) => res.sendFile(path.join(__dirname, 'public', 'payment-success.html')));

app.use((err, req, res, next) => {
  console.error('[Error]:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log('\n========================================');
  console.log('🚀 Luxen Developments Server Started');
  console.log('========================================');
  console.log(`📍 Port: ${PORT}`);
  console.log(`⚙️  Environment: ${process.env.NODE_ENV || 'production'}`);
  console.log(`🎮 Pterodactyl: ${PTERO_URL ? '✓' : '✗'}`);
  console.log(`🔑 App Key: ${PTERO_APP_KEY ? '✓' : '✗'}`);
  console.log(`🔑 Client Key: ${PTERO_CLIENT_KEY ? '✓' : '✗'}`);
  console.log(`💳 Cashfree: ${CASHFREE_APP_ID ? '✓' : '✗'}`);
  console.log(`📦 Plans: ${Object.keys(plans).length}`);
  console.log('========================================\n');
});

// Make server instance globally available for license monitoring
global.server = server;

server.on('error', (error) => {
  console.error('❌ Server error:', error.message);
  process.exit(1);
});

process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));

// Export server instance for license loader
if (typeof module !== 'undefined' && module.exports) {
  module.exports = server;
} else {
  // For eval context, return the server instance
  server;
}
