import {
    ApiResponse,
    AuthResponse,
    Server,
    ServerCreationRequest,
    ServerCreationResponse,
    PowerAction,
    WebSocketData,
    PaymentSession
} from '@/types';

class ApiClient {
    private baseUrl: string;
    private token: string | null = null;

    constructor(baseUrl: string = '/api') {
        this.baseUrl = baseUrl;
        this.token = typeof window !== 'undefined' ? (localStorage.getItem('authToken') || localStorage.getItem('token')) : null;
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const url = `${this.baseUrl}${endpoint}`;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        if (options.headers) {
            Object.assign(headers, options.headers);
        }

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        try {
            console.log(`🌐 API Request: ${options.method || 'GET'} ${url}`);

            const response = await fetch(url, {
                ...options,
                headers,
            });

            console.log(`📡 API Response: ${response.status} ${response.statusText}`);

            const data = await response.json();

            if (!response.ok) {
                const errorMessage = data.error || data.message || `HTTP ${response.status}: ${response.statusText}`;
                console.error(`❌ API Error [${endpoint}]:`, errorMessage, data);

                // Handle specific error cases
                if (response.status === 401) {
                    throw new Error('Authentication failed. Please login again.');
                } else if (response.status === 403) {
                    throw new Error('Access denied. Please check your permissions.');
                } else if (response.status === 404) {
                    throw new Error('Service not found. Please check if the server is running.');
                } else {
                    throw new Error(errorMessage);
                }
            }

            console.log(`✅ API Success [${endpoint}]:`, data);
            return data;
        } catch (error) {
            console.error(`💥 API Exception [${endpoint}]:`, error);

            // Re-throw with more context
            if (error instanceof Error) {
                throw new Error(`API call failed: ${error.message}`);
            }
            throw error;
        }
    }

    // Authentication
    async login(email: string, password: string): Promise<AuthResponse> {
        const response = await this.request<AuthResponse>('/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        if (response.success && response.idToken) {
            this.token = response.idToken;
            if (typeof window !== 'undefined') {
                localStorage.setItem('authToken', this.token);
                localStorage.setItem('token', this.token); // Keep both for compatibility
            }
        }

        return response;
    }

    async register(email: string, password: string, fullName: string): Promise<AuthResponse> {
        const response = await this.request<AuthResponse>('/register', {
            method: 'POST',
            body: JSON.stringify({ email, password, fullName }),
        });

        if (response.success && response.idToken) {
            this.token = response.idToken;
            if (typeof window !== 'undefined') {
                localStorage.setItem('authToken', this.token);
                localStorage.setItem('token', this.token); // Keep both for compatibility
            }
        }

        return response;
    }

    logout(): void {
        this.token = null;
        if (typeof window !== 'undefined') {
            localStorage.removeItem('authToken');
            localStorage.removeItem('token');
        }
    }

    // User Management
    async getUserServers(): Promise<ApiResponse<{ servers: Record<string, Server> }>> {
        return this.request('/user-servers');
    }

    async getPanelLogin(): Promise<ApiResponse<{
        panelUrl: string;
        email: string;
        hasAccount: boolean;
        pterodactylUserId?: number;
    }>> {
        return this.request('/panel-login');
    }

    // Server Management
    async createServer(serverData: ServerCreationRequest): Promise<ServerCreationResponse> {
        const response = await this.request<ServerCreationResponse>('/servers/create', {
            method: 'POST',
            body: JSON.stringify(serverData),
        });

        return response;
    }

    async serverPowerAction(action: PowerAction): Promise<ApiResponse> {
        return this.request('/server-power', {
            method: 'POST',
            body: JSON.stringify(action),
        });
    }

    async getServerWebSocket(serverId: string): Promise<ApiResponse<WebSocketData>> {
        return this.request(`/server-websocket/${serverId}`);
    }

    // Payment & Orders
    async createOrder(
        planId: string,
        amount: number,
        type: string = 'purchase',
        targetServerId?: string,
        botType?: string,
        serverType?: string,
        nodeId?: string,
        customPlan?: any
    ): Promise<{
        success: boolean;
        orderId: string;
        payment_session_id: string;
        order_id: string;
        error?: string;
    }> {
        const requestBody: any = { planId, amount, type };
        if (targetServerId) requestBody.targetServerId = targetServerId;
        if (botType) requestBody.botType = botType;
        if (serverType) requestBody.serverType = serverType;
        if (nodeId) requestBody.nodeId = nodeId;
        if (customPlan) requestBody.customPlan = customPlan;

        return this.request('/create-order', {
            method: 'POST',
            body: JSON.stringify(requestBody),
        });
    }

    // Generic HTTP methods
    async get<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'GET' });
    }

    async post<T>(endpoint: string, data?: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    async put<T>(endpoint: string, data?: any): Promise<T> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: data ? JSON.stringify(data) : undefined,
        });
    }

    async delete<T>(endpoint: string): Promise<T> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }

    async confirmPayment(orderId: string): Promise<{
        success: boolean;
        status?: string;
        serverId?: string;
        error?: string;
    }> {
        return this.request(`/confirm-payment?orderId=${orderId}`);
    }

    // Health Check
    async healthCheck(): Promise<ApiResponse<{
        status: string;
        timestamp: string;
        pterodactyl: string;
        pterodactylAppKey: string;
        pterodactylClientKey: string;
        cashfree: string;
        plans: number;
    }>> {
        return this.request('/health');
    }

    // Node Status
    async getNodeStatus(): Promise<{
        success: boolean;
        nodes: Record<string, any>;
        timestamp: number;
        error?: string;
    }> {
        return this.request('/minecraft-nodes-status');
    }

    // Utility Methods
    isAuthenticated(): boolean {
        return !!this.token && this.isValidToken(this.token);
    }

    private isValidToken(token: string): boolean {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.exp > Date.now() / 1000;
        } catch {
            return false;
        }
    }

    getToken(): string | null {
        return this.token;
    }

    setToken(token: string): void {
        this.token = token;
        if (typeof window !== 'undefined') {
            localStorage.setItem('authToken', token);
            localStorage.setItem('token', token);
        }
    }
}

// Create singleton instance
export const apiClient = new ApiClient();

// Export individual methods for convenience
export const {
    login,
    register,
    logout,
    getUserServers,
    getPanelLogin,
    createServer,
    serverPowerAction,
    getServerWebSocket,
    createOrder,
    confirmPayment,
    healthCheck,
    getNodeStatus,
    isAuthenticated,
    getToken,
    setToken,
    get,
    post,
    put,
    delete: deleteRequest,
} = apiClient;