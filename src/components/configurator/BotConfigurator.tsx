'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Button from '@/components/ui/Button';
import PremiumNovaRobot from '@/components/robot/PremiumNovaRobot';
import { ServerConfig } from '@/types';
import { cn } from '@/utils/cn';

interface BotConfiguratorProps {
    onConfigChange?: (config: ServerConfig) => void;
    onDeploy?: (config: ServerConfig, botType: 'nodejs' | 'python') => void;
    initialConfig?: Partial<ServerConfig>;
    className?: string;
}

const BotConfigurator: React.FC<BotConfiguratorProps> = ({
    onConfigChange,
    onDeploy,
    initialConfig = {},
    className
}) => {
    const [config, setConfig] = useState<ServerConfig>({
        ram: 1,
        cpu: 50,
        storage: 10,
        players: 2, // For bots, this represents number of concurrent bots
        ...initialConfig
    });

    const [selectedBotType, setSelectedBotType] = useState<'nodejs' | 'python'>('nodejs');
    const [isDeploying, setIsDeploying] = useState(false);

    // Bot type configurations
    const botTypes = [
        {
            id: 'nodejs' as const,
            name: 'Node.js',
            icon: 'fab fa-node-js',
            color: '#68D391',
            description: 'Perfect for Discord.js, Telegram bots, and web APIs',
            features: ['Discord.js Support', 'Express.js APIs', 'Real-time WebSockets', 'NPM Packages']
        },
        {
            id: 'python' as const,
            name: 'Python',
            icon: 'fab fa-python',
            color: '#4299E1',
            description: 'Great for discord.py, aiogram, and AI bots',
            features: ['Discord.py Support', 'AI/ML Libraries', 'Data Processing', 'Telegram Bots']
        }
    ];

    // Resource presets adapted for bot hosting
    const presets = [
        {
            name: 'Nano',
            description: 'Perfect for small Discord bots',
            config: { ram: 0.5, cpu: 25, storage: 5, players: 1 },
            price: 199,
            popular: false
        },
        {
            name: 'Micro',
            description: 'Great for medium-sized bots',
            config: { ram: 1, cpu: 50, storage: 10, players: 2 },
            price: 399,
            popular: true
        },
        {
            name: 'Small',
            description: 'Ideal for feature-rich bots',
            config: { ram: 2, cpu: 100, storage: 25, players: 3 },
            price: 699,
            popular: false
        },
        {
            name: 'Medium',
            description: 'Perfect for enterprise bots',
            config: { ram: 4, cpu: 200, storage: 50, players: 5 },
            price: 1299,
            popular: false
        }
    ];

    // Calculate estimated price based on resources
    const estimatedPrice = useMemo(() => {
        const basePrice = 150;
        const ramPrice = config.ram * 200;
        const cpuPrice = config.cpu * 2;
        const storagePrice = config.storage * 10;
        const botPrice = config.players * 50; // players field represents number of bots

        return Math.round(basePrice + ramPrice + cpuPrice + storagePrice + botPrice);
    }, [config]);

    // Update config and notify parent
    const updateConfig = (newConfig: Partial<ServerConfig>) => {
        const updatedConfig = { ...config, ...newConfig };
        setConfig(updatedConfig);
        onConfigChange?.(updatedConfig);
    };

    // Handle preset selection
    const selectPreset = (preset: typeof presets[0]) => {
        updateConfig(preset.config);
    };

    // Handle deployment
    const handleDeploy = async () => {
        if (!onDeploy) return;

        setIsDeploying(true);
        try {
            await onDeploy(config, selectedBotType);
        } finally {
            setIsDeploying(false);
        }
    };

    useEffect(() => {
        onConfigChange?.(config);
    }, [config, onConfigChange]);

    return (
        <div className={cn("space-y-8", className)}>
            {/* Bot Type Selection */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-4">Choose Bot Type</h3>
                <div className="grid md:grid-cols-2 gap-4">
                    {botTypes.map((type) => (
                        <div
                            key={type.id}
                            className={cn(
                                "p-4 rounded-xl border-2 cursor-pointer transition-all duration-300",
                                selectedBotType === type.id
                                    ? "border-orange-400 bg-orange-400/10"
                                    : "border-gray-600 bg-white/5 hover:border-gray-500 hover:bg-white/10"
                            )}
                            onClick={() => {
                                setSelectedBotType(type.id);
                            }}
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <i
                                    className={`${type.icon} text-2xl`}
                                    style={{ color: type.color }}
                                />
                                <div>
                                    <h4 className="font-semibold text-white">{type.name}</h4>
                                    <p className="text-sm text-gray-400">{type.description}</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1">
                                {type.features.map((feature, index) => (
                                    <span
                                        key={index}
                                        className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-full"
                                    >
                                        {feature}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Resource Presets */}
            <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white mb-4">Quick Presets</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {presets.map((preset, index) => (
                        <div
                            key={index}
                            className={cn(
                                "p-4 rounded-xl border cursor-pointer transition-all duration-300 hover:-translate-y-1",
                                preset.popular
                                    ? "border-orange-400 bg-orange-400/10"
                                    : "border-gray-600 bg-white/5 hover:border-gray-500"
                            )}
                            onClick={() => selectPreset(preset)}
                        >
                            {preset.popular && (
                                <div className="text-xs bg-orange-500 text-white px-2 py-1 rounded-full mb-2 inline-block">
                                    POPULAR
                                </div>
                            )}
                            <h4 className="font-semibold text-white mb-1">{preset.name}</h4>
                            <p className="text-xs text-gray-400 mb-3">{preset.description}</p>
                            <div className="space-y-1 text-xs text-gray-300">
                                <div>RAM: {preset.config.ram}GB</div>
                                <div>CPU: {preset.config.cpu}%</div>
                                <div>Storage: {preset.config.storage}GB</div>
                                <div>Bots: {preset.config.players}</div>
                            </div>
                            <div className="mt-3 text-orange-400 font-semibold">
                                ₹{preset.price}/mo
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Custom Configuration */}
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Configuration Controls */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-white mb-4">Custom Configuration</h3>

                    {/* RAM Slider */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">
                                <i className="fas fa-memory text-green-400 mr-2" />
                                RAM Memory
                            </label>
                            <span className="text-green-400 font-semibold">{config.ram}GB</span>
                        </div>
                        <input
                            type="range"
                            min="0.5"
                            max="8"
                            step="0.5"
                            value={config.ram}
                            onChange={(e) => updateConfig({ ram: parseFloat(e.target.value) })}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-green"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>0.5GB</span>
                            <span>8GB</span>
                        </div>
                    </div>

                    {/* CPU Slider */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">
                                <i className="fas fa-microchip text-orange-400 mr-2" />
                                CPU Power
                            </label>
                            <span className="text-orange-400 font-semibold">{config.cpu}%</span>
                        </div>
                        <input
                            type="range"
                            min="25"
                            max="200"
                            step="25"
                            value={config.cpu}
                            onChange={(e) => updateConfig({ cpu: parseInt(e.target.value) })}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-orange"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>25%</span>
                            <span>200%</span>
                        </div>
                    </div>

                    {/* Storage Slider */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">
                                <i className="fas fa-hdd text-purple-400 mr-2" />
                                SSD Storage
                            </label>
                            <span className="text-purple-400 font-semibold">{config.storage}GB</span>
                        </div>
                        <input
                            type="range"
                            min="5"
                            max="100"
                            step="5"
                            value={config.storage}
                            onChange={(e) => updateConfig({ storage: parseInt(e.target.value) })}
                            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-purple"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>5GB</span>
                            <span>100GB</span>
                        </div>
                    </div>

                    {/* Bot Count Selector */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">
                                <i className="fas fa-robot text-cyan-400 mr-2" />
                                Concurrent Bots
                            </label>
                            <span className="text-cyan-400 font-semibold">{config.players}</span>
                        </div>
                        <div className="grid grid-cols-5 gap-2">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                    key={num}
                                    onClick={() => updateConfig({ players: num })}
                                    className={cn(
                                        "p-2 rounded-lg border-2 transition-all duration-200",
                                        config.players === num
                                            ? "border-cyan-400 bg-cyan-400/20 text-cyan-400"
                                            : "border-gray-600 bg-white/5 text-gray-400 hover:border-gray-500"
                                    )}
                                >
                                    {num}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Pricing Display */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-400">Estimated Price</span>
                            <span className="text-2xl font-bold text-orange-400">₹{estimatedPrice}</span>
                        </div>
                        <div className="text-sm text-gray-500">per month</div>

                        {/* Price Breakdown */}
                        <div className="mt-3 pt-3 border-t border-white/10 space-y-1 text-xs text-gray-400">
                            <div className="flex justify-between">
                                <span>Base Price</span>
                                <span>₹150</span>
                            </div>
                            <div className="flex justify-between">
                                <span>RAM ({config.ram}GB)</span>
                                <span>₹{config.ram * 200}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>CPU ({config.cpu}%)</span>
                                <span>₹{config.cpu * 2}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Storage ({config.storage}GB)</span>
                                <span>₹{config.storage * 10}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Bots ({config.players})</span>
                                <span>₹{config.players * 50}</span>
                            </div>
                        </div>
                    </div>

                    {/* Deploy Button */}
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500"
                        onClick={handleDeploy}
                        disabled={isDeploying}
                    >
                        {isDeploying ? (
                            <>
                                <i className="fas fa-spinner fa-spin mr-2" />
                                Deploying Bot...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-rocket mr-2" />
                                Deploy {selectedBotType === 'nodejs' ? 'Node.js' : 'Python'} Bot
                            </>
                        )}
                    </Button>
                </div>

                {/* Premium Nova Robot Display */}
                <div className="flex flex-col items-center justify-center">
                    <PremiumNovaRobot
                        config={config}
                        isBotConfig={true}
                    />

                    {/* Configuration Summary */}
                    <div className="mt-6 bg-white/5 rounded-xl p-4 w-full max-w-sm">
                        <h4 className="text-white font-semibold mb-3 text-center">Bot Configuration</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Type:</span>
                                <span className="text-white font-medium">
                                    {selectedBotType === 'nodejs' ? 'Node.js' : 'Python'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">RAM:</span>
                                <span className="text-green-400">{config.ram}GB</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">CPU:</span>
                                <span className="text-orange-400">{config.cpu}%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Storage:</span>
                                <span className="text-purple-400">{config.storage}GB</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Bots:</span>
                                <span className="text-cyan-400">{config.players}</span>
                            </div>
                            <div className="pt-2 border-t border-white/10 flex justify-between">
                                <span className="text-gray-400">Monthly Cost:</span>
                                <span className="text-orange-400 font-bold">₹{estimatedPrice}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BotConfigurator;