// Core Types for Nova Nodes Platform

export interface User {
    email: string;
    fullName: string;
    createdAt: number;
    servers: Record<string, Server>;
    pterodactylUserId?: number;
    role?: 'admin' | 'user' | 'moderator';
    isAdmin?: boolean;
    permissions?: string[];
}

export interface Server {
    id: string;
    name: string;
    planId?: string;
    plan?: string;
    version?: string;
    type?: string;
    config?: ServerConfig;
    status: ServerStatus;
    createdAt: number;
    expiry?: number;
    expiresAt?: number;
    suspendedAt?: number;
    deleteAt?: number;
    lastRenewedAt?: number;
    renewalCount?: number;
    lifecycleStatus?: 'active' | 'suspended' | 'deleted';
    daysRemaining?: number;
    ip?: string;
    port?: number;
    monthlyPrice?: number;
    price?: number;
    node?: {
        id: string | number;
        name: string;
        location?: number;
    };
    uuid?: string;
    environment?: Record<string, string>;
}

export interface ServerConfig {
    ram: number;
    cpu: number;
    storage: number;
    backup: number; // Number of backup slots
    allocation: number; // Number of allocations/ports
    location?: string;
    players?: number; // Max players (for Minecraft) or concurrent bots (for bot hosting)
}

export type ServerStatus = 'active' | 'installing' | 'stopped' | 'suspended' | 'error';

export interface Plan {
    name: string;
    displayName?: string;
    resources: {
        ram: { amount: number };
        cpu: { percentage: number };
        storage: { amount: number };
        databases?: number;
        backups?: { retention: number };
        players?: number;
    };
    price?: number;
}

export interface Order {
    orderId: string;
    email: string;
    planId: string;
    amount: number;
    type: 'purchase' | 'upgrade';
    targetServerId?: string;
    status: OrderStatus;
    createdAt: number;
    cashfreeOrderId?: string;
    serverId?: string;
}

export type OrderStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

export interface PaymentSession {
    payment_session_id: string;
    order_id: string;
}

export interface RobotConfig {
    ram: number;
    cpu: number;
    storage: number;
    players: number;
    location?: string;
}

export interface RobotAnimationState {
    powerLevel: number;
    coreGlow: number;
    antennaSegments: number;
    backpackScale: number;
    armEnhancement: number;
    overallGlow: number;
    locationEffect?: {
        color: string;
        intensity: number;
        flag: string;
    };
}

export interface PricingConfig {
    basePrice: number;
    ramPrice: number;
    cpuPrice: number;
    storagePrice: number;
    backupPrice: number;
    allocationPrice: number;
}

export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

export interface AuthResponse {
    success: boolean;
    idToken: string;
    user?: {
        email: string;
        fullName: string;
    };
    pterodactylUserId?: number;
    error?: string;
    message?: string;
}

export interface ServerCreationRequest {
    name: string;
    version: string;
    type: string;
    config: ServerConfig;
}

export interface ServerCreationResponse {
    success: boolean;
    serverId: string;
    message: string;
    estimatedTime: string;
    ip: string;
    port: number;
}

export interface PowerAction {
    serverId: string;
    action: 'start' | 'stop' | 'restart' | 'kill';
}

export interface WebSocketData {
    token: string;
    socket: string;
}

// Component Props Types
export interface ButtonProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    disabled?: boolean;
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
}

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface ToastProps {
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
    onClose?: () => void;
}

export interface ConfigSliderProps {
    label: string;
    icon: string;
    value: number;
    min: number;
    max: number;
    step: number;
    unit?: string;
    price: number;
    onChange: (value: number) => void;
    marks?: string[];
}

export interface RobotProps {
    config: RobotConfig;
    size?: 'sm' | 'md' | 'lg';
    interactive?: boolean;
    showStats?: boolean;
}

export interface ServiceCardProps {
    title: string;
    description: string;
    icon: string;
    features: string[];
    stats: Array<{
        value: string;
        label: string;
    }>;
    onSelect: () => void;
}

export interface TestimonialProps {
    content: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    rating: number;
}

// Navigation Types
export interface NavItem {
    label: string;
    href: string;
    icon?: string;
    active?: boolean;
}

// Form Types
export interface LoginForm {
    email: string;
    password: string;
}

export interface RegisterForm {
    email: string;
    password: string;
    fullName: string;
    confirmPassword: string;
}

export interface ServerForm {
    name: string;
    version: string;
    type: string;
}

// Animation Types
export interface ParticleConfig {
    count: number;
    size: { min: number; max: number };
    speed: { min: number; max: number };
    opacity: { min: number; max: number };
}

export interface AnimationConfig {
    duration: number;
    delay?: number;
    easing?: string;
    repeat?: boolean;
}

// Error Types
export interface ApiError {
    error: string;
    message?: string;
    statusCode?: number;
}

// Environment Types
export interface EnvironmentConfig {
    apiUrl: string;
    wsUrl: string;
    pterodactylUrl: string;
    cashfreeUrl: string;
    environment: 'development' | 'staging' | 'production';
}

// Utility Types
export type DeepPartial<T> = {
    [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;