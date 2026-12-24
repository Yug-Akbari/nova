# Luxen Developments - Enterprise Minecraft Hosting Platform

A complete enterprise-grade Minecraft server hosting platform with advanced security, Pterodactyl Panel integration, and comprehensive license protection system.

## 🛡️ Enterprise Security Features

- **Hardware Binding**: Licenses tied to specific hardware configurations
- **Multi-Layer Validation**: 10-layer security system with real-time monitoring
- **Anti-Piracy Protection**: Advanced detection and prevention of unauthorized usage
- **Code Obfuscation**: Frontend code protected against reverse engineering
- **Real-time Monitoring**: Continuous license validation every 30 seconds
- **Tamper Detection**: Automatic shutdown on security violations
- **Comprehensive Logging**: All security events tracked and reported

## 🚀 Core Features

- **User Authentication**: Secure JWT-based login/registration system
- **Server Management**: Complete Minecraft server lifecycle management via Pterodactyl Panel
- **Payment Integration**: Cashfree payment gateway with order tracking
- **Multiple Plans**: Starter, Basic, Pro, and Enterprise hosting plans
- **Real-time Updates**: Live server status and management interface
- **Responsive Design**: Optimized for desktop and mobile devices
- **Enterprise Security**: Military-grade protection against theft and unauthorized usage

## 🏗️ Tech Stack

- **Backend**: Node.js, Express.js with enterprise security layers
- **Frontend**: Vanilla JavaScript (obfuscated), HTML5, CSS3
- **Database**: JSON file storage with Firebase integration
- **Panel Integration**: Pterodactyl Panel API with comprehensive error handling
- **Payment**: Cashfree Payment Gateway with webhook verification
- **Security**: AES-256 encryption, hardware fingerprinting, multi-server validation
- **Deployment**: Firebase Hosting ready with enterprise configuration

## 📦 Project Structure

```
automatin-2.0/
├── 🔒 SECURITY SYSTEM
│   ├── server-loader.js              # Advanced security loader
│   ├── advanced-license-manager.js   # Enterprise license management
│   ├── hardware-fingerprint.js       # Hardware binding system
│   ├── multi-server-validator.js     # Multi-server validation
│   ├── dynamic-code-loader.js        # Code integrity monitoring
│   ├── network-license-validator.js  # Network-based protection
│   └── obfuscate-frontend.js         # Code obfuscation system
├── 🔐 ENCRYPTED FILES
│   ├── server.encrypted.js           # AES-256 encrypted server code
│   ├── encryption-keys.json          # Encryption keys
│   └── serviceAccountKey.json        # Firebase authentication
├── 📦 CLIENT SYSTEM
│   ├── create-client-package.js      # Enterprise package creator
│   └── create-package-interactive.js # Interactive package creation
├── 🌐 FRONTEND
│   ├── public/                       # Original frontend files
│   └── public-build/                 # Obfuscated frontend files
├── 📊 DATA
│   ├── data/users.json              # User accounts
│   ├── data/orders.json             # Payment orders
│   └── data/serversToUsers.json     # Server assignments
├── 🔧 CONFIGURATION
│   ├── .env                         # Environment configuration
│   ├── firebase.json               # Firebase hosting config
│   ├── package.json                # Dependencies
│   └── ENTERPRISE-SECURITY-SUMMARY.md # Security documentation
└── 📚 DOCUMENTATION
    └── README.md                    # This file
```

## ⚡ Quick Start

### For Development/Testing

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   # Edit .env with your configuration
   # Add Pterodactyl Panel credentials
   # Add Cashfree payment credentials
   ```

3. **Start development server**
   ```bash
   npm start
   ```

### For Production Deployment

1. **Create client package**
   ```bash
   node create-client-package.js "ClientName" 30
   ```

2. **Deploy obfuscated frontend**
   ```bash
   node obfuscate-frontend.js
   # Use files from public-build/ directory
   ```

## 🔐 Security Configuration

### Enterprise License System

The platform uses a comprehensive 10-layer security system:

1. **Hardware Fingerprinting** - Unique hardware identification
2. **Code Obfuscation** - Frontend protection against reverse engineering
3. **Multi-Server Validation** - Redundant license validation
4. **Dynamic Code Loading** - Real-time integrity verification
5. **Network Protection** - IP-based access control
6. **Advanced License Management** - Enterprise-grade license system
7. **Anti-Piracy Detection** - License sharing prevention
8. **Usage Analytics** - Comprehensive monitoring
9. **Encrypted Configuration** - Secure data storage
10. **Security Monitoring** - Real-time threat detection

### Client Package Creation

```bash
# Create enterprise client package
node create-client-package.js "ClientName" [duration-days]

# Interactive package creation
node create-package-interactive.js
```

## 🌐 Environment Configuration

```env
# Server Configuration
PORT=25589
NODE_ENV=production

# Pterodactyl Panel Configuration
PTERO_URL=https://your-panel.com
PTERO_APP_KEY=ptla_your_application_key
PTERO_CLIENT_KEY=ptlc_your_client_key
EGG_ID=2
LOCATION_ID=1
NODE_ID=1
NEST_ID=1

# Cashfree Payment Gateway
CASHFREE_APP_ID=your_app_id
CASHFREE_SECRET_KEY=your_secret_key
CASHFREE_API_VERSION=2022-09-01
CASHFREE_BASE_URL=https://sandbox.cashfree.com/pg

# Enterprise Security (Auto-configured in client packages)
LICENSE_KEY=LD-XXXXXXXXX-XXXXXXXX-XXXXXXXX
HARDWARE_FINGERPRINT=auto_generated
HARDWARE_BINDING=true
ANTI_TAMPERING=true
LICENSE_CHECK_INTERVAL=30000
```

## 💳 Hosting Plans

| Plan | RAM | Storage | CPU | Bandwidth | Price |
|------|-----|---------|-----|-----------|-------|
| Starter | 1GB | 5GB | 1 Core | 100GB | ₹99/month |
| Basic | 2GB | 10GB | 2 Cores | 200GB | ₹199/month |
| Pro | 4GB | 20GB | 3 Cores | 500GB | ₹399/month |
| Enterprise | 8GB | 50GB | 4 Cores | 1TB | ₹799/month |

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration with validation
- `POST /api/auth/login` - Secure user login
- `POST /api/auth/logout` - Session termination

### Server Management
- `GET /api/servers` - Get user's servers
- `POST /api/servers/create` - Create new Minecraft server
- `GET /api/servers/:id` - Get server details and status
- `POST /api/servers/:id/power` - Server power management
- `DELETE /api/servers/:id` - Delete server

### Payment Processing
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment completion
- `GET /api/payments/plans` - Get available hosting plans
- `GET /api/payments/orders` - Get user's order history

## 🚨 Security Warnings

### For Clients
- ❌ **NEVER** share license keys or client packages
- ❌ **NEVER** attempt to reverse engineer or modify code
- ❌ **NEVER** run on multiple machines simultaneously
- ❌ **NEVER** use debugging tools or analysis software

### Automatic Enforcement
- Server **immediately terminates** if violations detected
- All security incidents are **logged and reported**
- License will be **permanently deactivated** for violations
- **Real-time monitoring** ensures continuous compliance

## 📞 Support & Contact

**Luxen Developments Support:**
- Email: support@luxendevelopments.com
- Website: https://luxendevelopments.com
- Emergency: Include Hardware ID in all communications

**For License Issues:**
- Hardware fingerprint mismatch: Contact for license transfer
- License expired: Renew license through support
- Suspicious activity: Contact support immediately

## 📄 License

This is proprietary enterprise software with advanced security protection.

**Enterprise License Terms:**
- Duration: As specified in license agreement
- Binding: Single hardware configuration only
- Monitoring: 24/7 automated compliance checking
- Violations: Result in immediate license termination
- Renewal: Required before expiry for continued operation

## 🎯 Production Deployment

### Firebase Hosting
```bash
firebase deploy --only hosting
# Uses obfuscated files from public-build/
```

### Client Distribution
1. Create client package with hardware binding
2. Distribute ZIP file to authorized clients
3. Provide installation and configuration support
4. Monitor usage through enterprise dashboard

---

**© 2025 Luxen Developments. All rights reserved.**
**Enterprise Security Package - Unauthorized use is strictly prohibited.**#   N o v a - N o d e s 
 
 #   n o v a 
 .
 
