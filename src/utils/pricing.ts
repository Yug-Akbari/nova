import { ServerConfig, PricingConfig } from '@/types';

// Node-based RAM pricing (per GB)
export const NODE_RAM_PRICING: { [nodeId: string]: { price: number; processor: string } } = {
    '1': { price: 50, processor: 'Intel Xeon E-2386G' },   // India-Mumbai-1
    '2': { price: 60, processor: 'AMD EPYC 7763' },        // India-Mumbai-2
    '3': { price: 70, processor: 'Intel i7-7700K' },       // Singapore
};

// Fixed pricing for other components
export const COMPONENT_PRICING = {
    cpuPerHalfCore: 30,      // ₹30 per 0.5 core (so ₹60 per full core)
    storagePerGB: 20,        // ₹20 per GB storage
    backupPerSlot: 10,       // ₹10 per backup slot
    allocationPerSlot: 20,   // ₹20 per allocation
    databasePerGB: 20,       // ₹20 per 1GB database
};

export const DEFAULT_PRICING: PricingConfig = {
    basePrice: 0,            // No base price, everything is component-based
    ramPrice: 50,            // Default RAM price (will be overridden by node)
    cpuPrice: 60,            // ₹60 per core (0.5 core = ₹30)
    storagePrice: 20,        // ₹20 per GB
    backupPrice: 10,         // ₹10 per backup slot
    allocationPrice: 20,     // ₹20 per allocation
};

export class PricingCalculator {
    private config: PricingConfig;
    private selectedNodeId: string = '1';

    constructor(config: PricingConfig = DEFAULT_PRICING) {
        this.config = config;
    }

    setSelectedNode(nodeId: string) {
        this.selectedNodeId = nodeId;
    }

    getSelectedNode(): string {
        return this.selectedNodeId;
    }

    getRamPriceForNode(nodeId?: string): number {
        const node = nodeId || this.selectedNodeId;
        return NODE_RAM_PRICING[node]?.price || 50;
    }

    calculateComponentCost(type: keyof ServerConfig, value: number, nodeId?: string): number {
        switch (type) {
            case 'ram':
                // RAM pricing based on node
                const ramPrice = this.getRamPriceForNode(nodeId);
                return Math.max(0, value * ramPrice);
            case 'cpu':
                // CPU: ₹30 per 0.5 core = ₹60 per core
                // value is in percentage (100 = 1 core, 200 = 2 cores)
                // If value is small (1-16), treat as cores directly
                const cores = value > 100 ? value / 100 : value;
                return Math.max(0, cores * COMPONENT_PRICING.cpuPerHalfCore * 2);
            case 'storage':
                // Storage: ₹2 per GB
                return Math.max(0, value * COMPONENT_PRICING.storagePerGB);
            case 'backup':
                // Backup: ₹10 per slot
                return Math.max(0, value * COMPONENT_PRICING.backupPerSlot);
            case 'allocation':
                // Allocation: ₹20 per slot
                return Math.max(0, value * COMPONENT_PRICING.allocationPerSlot);
            default:
                return 0;
        }
    }

    calculateTotalUpgrades(serverConfig: ServerConfig, nodeId?: string): number {
        const ramCost = this.calculateComponentCost('ram', serverConfig.ram, nodeId);
        const cpuCost = this.calculateComponentCost('cpu', serverConfig.cpu, nodeId);
        const storageCost = this.calculateComponentCost('storage', serverConfig.storage, nodeId);
        const backupCost = this.calculateComponentCost('backup', serverConfig.backup || 1, nodeId);
        const allocationCost = this.calculateComponentCost('allocation', serverConfig.allocation || 1, nodeId);

        return ramCost + cpuCost + storageCost + backupCost + allocationCost;
    }

    calculateTotalPrice(serverConfig: ServerConfig, nodeId?: string): number {
        return this.calculateTotalUpgrades(serverConfig, nodeId);
    }

    calculatePowerLevel(serverConfig: ServerConfig): number {
        const ramScore = Math.min(serverConfig.ram / 32, 1) * 2.5;
        const cpuCores = serverConfig.cpu > 100 ? serverConfig.cpu / 100 : serverConfig.cpu;
        const cpuScore = Math.min(cpuCores / 16, 1) * 2.5;
        const storageScore = Math.min(serverConfig.storage / 1000, 1) * 2.5;
        const backupScore = Math.min((serverConfig.backup || 1) / 10, 1) * 1.25;
        const allocationScore = Math.min((serverConfig.allocation || 1) / 5, 1) * 1.25;

        return Math.ceil(ramScore + cpuScore + storageScore + backupScore + allocationScore);
    }

    getComponentBreakdown(serverConfig: ServerConfig, nodeId?: string) {
        const node = nodeId || this.selectedNodeId;
        return {
            base: 0,
            ram: this.calculateComponentCost('ram', serverConfig.ram, node),
            cpu: this.calculateComponentCost('cpu', serverConfig.cpu, node),
            storage: this.calculateComponentCost('storage', serverConfig.storage, node),
            backup: this.calculateComponentCost('backup', serverConfig.backup || 1, node),
            allocation: this.calculateComponentCost('allocation', serverConfig.allocation || 1, node),
            upgrades: this.calculateTotalUpgrades(serverConfig, node),
            total: this.calculateTotalPrice(serverConfig, node),
            powerLevel: this.calculatePowerLevel(serverConfig),
            nodeId: node,
            ramPricePerGB: this.getRamPriceForNode(node),
        };
    }

    formatPrice(amount: number, currency: string = '₹'): string {
        return `${currency}${amount.toLocaleString()}`;
    }

    comparePlans(config1: ServerConfig, config2: ServerConfig, nodeId?: string) {
        const price1 = this.calculateTotalPrice(config1, nodeId);
        const price2 = this.calculateTotalPrice(config2, nodeId);
        const power1 = this.calculatePowerLevel(config1);
        const power2 = this.calculatePowerLevel(config2);

        return {
            priceDifference: price2 - price1,
            powerDifference: power2 - power1,
            betterValue: price1 / power1 < price2 / power2 ? 'config1' : 'config2',
        };
    }

    getRecommendedConfigs() {
        return {
            starter: {
                ram: 2,
                cpu: 1,
                storage: 10,
                backup: 1,
                allocation: 1,
            },
            basic: {
                ram: 4,
                cpu: 2,
                storage: 25,
                backup: 2,
                allocation: 1,
            },
            popular: {
                ram: 6,
                cpu: 3,
                storage: 50,
                backup: 3,
                allocation: 2,
            },
            professional: {
                ram: 8,
                cpu: 4,
                storage: 100,
                backup: 5,
                allocation: 3,
            },
            enterprise: {
                ram: 16,
                cpu: 8,
                storage: 250,
                backup: 7,
                allocation: 5,
            },
        };
    }

    validateConfig(config: ServerConfig): { valid: boolean; errors: string[] } {
        const errors: string[] = [];

        if (config.ram < 1 || config.ram > 32) {
            errors.push('RAM must be between 1GB and 32GB');
        }

        if (config.cpu < 1 || config.cpu > 16) {
            errors.push('CPU cores must be between 1 and 16');
        }

        if (config.storage < 10 || config.storage > 50) {
            errors.push('Storage must be between 10GB and 50GB');
        }

        if (config.backup && (config.backup < 1 || config.backup > 10)) {
            errors.push('Backup slots must be between 1 and 10');
        }

        if (config.allocation && (config.allocation < 1 || config.allocation > 5)) {
            errors.push('Allocations must be between 1 and 5');
        }

        return {
            valid: errors.length === 0,
            errors,
        };
    }

    // Get pricing info for display
    getPricingInfo(nodeId?: string) {
        const node = nodeId || this.selectedNodeId;
        const nodeInfo = NODE_RAM_PRICING[node] || NODE_RAM_PRICING['1'];

        return {
            ramPerGB: nodeInfo.price,
            processor: nodeInfo.processor,
            cpuPerCore: COMPONENT_PRICING.cpuPerHalfCore * 2,
            cpuPerHalfCore: COMPONENT_PRICING.cpuPerHalfCore,
            storagePerGB: COMPONENT_PRICING.storagePerGB,
            backupPerSlot: COMPONENT_PRICING.backupPerSlot,
            allocationPerSlot: COMPONENT_PRICING.allocationPerSlot,
            databasePerGB: COMPONENT_PRICING.databasePerGB,
        };
    }
}

// Create singleton instance
export const pricingCalculator = new PricingCalculator();

// Export convenience functions
export const {
    calculateComponentCost,
    calculateTotalUpgrades,
    calculateTotalPrice,
    calculatePowerLevel,
    getComponentBreakdown,
    formatPrice,
    comparePlans,
    getRecommendedConfigs,
    validateConfig,
    setSelectedNode,
    getSelectedNode,
    getRamPriceForNode,
    getPricingInfo,
} = pricingCalculator;

// Export constants
export { NODE_RAM_PRICING, COMPONENT_PRICING };
