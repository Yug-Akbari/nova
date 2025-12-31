import { ServerConfig, PricingConfig } from '@/types';

export const DEFAULT_PRICING: PricingConfig = {
    basePrice: 299,
    ramPrice: 75,      // per GB above 2GB
    cpuPrice: 50,      // per core above 2 cores
    storagePrice: 2,   // per GB above 25GB
    playersPrice: 3,   // per 20 players above 20
};

export class PricingCalculator {
    private config: PricingConfig;

    constructor(config: PricingConfig = DEFAULT_PRICING) {
        this.config = config;
    }

    calculateComponentCost(type: keyof ServerConfig, value: number): number {
        switch (type) {
            case 'ram':
                return Math.max(0, (value - 2) * this.config.ramPrice);
            case 'cpu':
                return Math.max(0, (value - 2) * this.config.cpuPrice);
            case 'storage':
                return Math.max(0, (value - 25) * this.config.storagePrice);
            case 'players':
                return Math.max(0, Math.floor((value - 20) / 20) * this.config.playersPrice);
            default:
                return 0;
        }
    }

    calculateTotalUpgrades(serverConfig: ServerConfig): number {
        const ramCost = this.calculateComponentCost('ram', serverConfig.ram);
        const cpuCost = this.calculateComponentCost('cpu', serverConfig.cpu);
        const storageCost = this.calculateComponentCost('storage', serverConfig.storage);
        const playersCost = this.calculateComponentCost('players', serverConfig.players);

        return ramCost + cpuCost + storageCost + playersCost;
    }

    calculateTotalPrice(serverConfig: ServerConfig): number {
        return this.config.basePrice + this.calculateTotalUpgrades(serverConfig);
    }

    calculatePowerLevel(serverConfig: ServerConfig): number {
        // Calculate power level (1-10 scale)
        const ramScore = Math.min(serverConfig.ram / 32, 1) * 2.5;
        const cpuScore = Math.min(serverConfig.cpu / 16, 1) * 2.5;
        const storageScore = Math.min(serverConfig.storage / 1000, 1) * 2.5;
        const playersScore = Math.min(serverConfig.players / 500, 1) * 2.5;

        return Math.ceil(ramScore + cpuScore + storageScore + playersScore);
    }

    getComponentBreakdown(serverConfig: ServerConfig) {
        return {
            base: this.config.basePrice,
            ram: this.calculateComponentCost('ram', serverConfig.ram),
            cpu: this.calculateComponentCost('cpu', serverConfig.cpu),
            storage: this.calculateComponentCost('storage', serverConfig.storage),
            players: this.calculateComponentCost('players', serverConfig.players),
            upgrades: this.calculateTotalUpgrades(serverConfig),
            total: this.calculateTotalPrice(serverConfig),
            powerLevel: this.calculatePowerLevel(serverConfig),
        };
    }

    formatPrice(amount: number, currency: string = '₹'): string {
        return `${currency}${amount.toLocaleString()}`;
    }

    // Utility methods for plan comparison
    comparePlans(config1: ServerConfig, config2: ServerConfig) {
        const price1 = this.calculateTotalPrice(config1);
        const price2 = this.calculateTotalPrice(config2);
        const power1 = this.calculatePowerLevel(config1);
        const power2 = this.calculatePowerLevel(config2);

        return {
            priceDifference: price2 - price1,
            powerDifference: power2 - power1,
            betterValue: price1 / power1 < price2 / power2 ? 'config1' : 'config2',
        };
    }

    // Get recommended configurations
    getRecommendedConfigs() {
        return {
            starter: {
                ram: 2,
                cpu: 2,
                storage: 25,
                players: 20,
            },
            popular: {
                ram: 4,
                cpu: 4,
                storage: 50,
                players: 50,
            },
            professional: {
                ram: 8,
                cpu: 6,
                storage: 100,
                players: 100,
            },
            enterprise: {
                ram: 16,
                cpu: 8,
                storage: 250,
                players: 200,
            },
        };
    }

    // Validate configuration limits
    validateConfig(config: ServerConfig): { valid: boolean; errors: string[] } {
        const errors: string[] = [];

        if (config.ram < 2 || config.ram > 32) {
            errors.push('RAM must be between 2GB and 32GB');
        }

        if (config.cpu < 2 || config.cpu > 16) {
            errors.push('CPU cores must be between 2 and 16');
        }

        if (config.storage < 25 || config.storage > 1000) {
            errors.push('Storage must be between 25GB and 1TB');
        }

        if (config.players < 20 || config.players > 500) {
            errors.push('Player slots must be between 20 and 500');
        }

        return {
            valid: errors.length === 0,
            errors,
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
} = pricingCalculator;