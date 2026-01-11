'use client';

import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { ServerConfig } from '@/types';
import { pricingCalculator, NODE_RAM_PRICING, COMPONENT_PRICING } from '@/utils/pricing';
import PremiumNovaRobot from '@/components/robot/PremiumNovaRobot';
import ConfigSlider from './ConfigSlider';
import MinecraftPaymentModal from '@/components/payment/MinecraftPaymentModal';
import Button from '@/components/ui/Button';

interface MinecraftConfiguratorProps {
    onDeploy: (config: ServerConfig) => void;
    loading?: boolean;
    theme?: 'default' | 'minecraft' | 'vps' | 'web' | 'bot';
    nodes?: any;
    serverTypes?: any;
    selectedNodeId?: string;
}

const MinecraftConfigurator: React.FC<MinecraftConfiguratorProps> = ({
    onDeploy,
    loading = false,
    theme = 'minecraft',
    nodes = {},
    serverTypes = {},
    selectedNodeId = '1',
}) => {
    // Theme colors
    const themeColors = {
        minecraft: {
            primary: 'green',
            gradient: 'from-green-500 to-emerald-500',
            text: 'text-green-400',
            border: 'border-green-500/20',
            bg: 'bg-green-500/10',
        },
        vps: {
            primary: 'blue',
            gradient: 'from-blue-500 to-cyan-500',
            text: 'text-blue-400',
            border: 'border-blue-500/20',
            bg: 'bg-blue-500/10',
        },
        web: {
            primary: 'purple',
            gradient: 'from-purple-500 to-pink-500',
            text: 'text-purple-400',
            border: 'border-purple-500/20',
            bg: 'bg-purple-500/10',
        },
        bot: {
            primary: 'orange',
            gradient: 'from-orange-500 to-red-500',
            text: 'text-orange-400',
            border: 'border-orange-500/20',
            bg: 'bg-orange-500/10',
        },
        default: {
            primary: 'primary',
            gradient: 'from-secondary-500 to-accent-500',
            text: 'text-primary-400',
            border: 'border-white/10',
            bg: 'bg-white/5',
        },
    };

    const colors = themeColors[theme] || themeColors.default;
    const [config, setConfig] = useState<ServerConfig>({
        ram: 4,
        cpu: 2,
        storage: 50,
        backup: 3,
        allocation: 1,
        location: 'mumbai',
    });

    const [selectedNode, setSelectedNode] = useState<string>(selectedNodeId);
    const [selectedServerType, setSelectedServerType] = useState<string>('paper');
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    // Update selected node when prop changes
    useEffect(() => {
        setSelectedNode(selectedNodeId);
        pricingCalculator.setSelectedNode(selectedNodeId);
    }, [selectedNodeId]);

    // Calculate pricing based on selected node
    const pricing = useMemo(() => {
        return pricingCalculator.getComponentBreakdown(config, selectedNode);
    }, [config, selectedNode]);

    // Get pricing info for current node
    const pricingInfo = useMemo(() => {
        return pricingCalculator.getPricingInfo(selectedNode);
    }, [selectedNode]);

    const handleConfigChange = useCallback((type: keyof ServerConfig, value: number | string) => {
        console.log(`🔍 ALLOCATION DEBUG - Config change: ${type} = ${value}`);
        setConfig(prev => {
            const newConfig = {
                ...prev,
                [type]: value,
            };
            console.log('🔍 ALLOCATION DEBUG - New config:', newConfig);
            return newConfig;
        });
    }, []);

    const handleDeploy = () => {
        setIsPaymentModalOpen(true);
    };

    const handlePaymentSuccess = (serverId: string) => {
        setIsPaymentModalOpen(false);
        onDeploy(config);
        console.log('Server created successfully:', serverId);
    };

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Configure Your Minecraft Server</h3>
                <p className="text-sm sm:text-base text-gray-400">
                    Choose your server location, type, and customize specifications
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
                {/* Robot Display - Hidden on mobile, shown on larger screens */}
                <div className="hidden lg:flex flex-col items-center gap-6 lg:sticky lg:top-24">
                    <PremiumNovaRobot
                        config={config}
                        nodeId={selectedNode}
                    />
                </div>

                {/* Configuration Panel */}
                <div className="space-y-4 sm:space-y-6 lg:col-span-1">
                    {/* Node Selection */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r ${colors.gradient} rounded-lg flex items-center justify-center`}>
                                <i className="fas fa-globe text-white text-xs sm:text-sm" />
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-white">Server Location</h3>
                                <p className="text-xs sm:text-sm text-gray-400">Choose your server node for optimal performance</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                            {Object.entries(nodes).map(([nodeId, node]: [string, any]) => {
                                const nodePrice = NODE_RAM_PRICING[nodeId]?.price || 50;
                                const nodeProcessor = NODE_RAM_PRICING[nodeId]?.processor || node.processor;
                                return (
                                    <div
                                        key={nodeId}
                                        className={`relative p-3 sm:p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 touch-manipulation ${selectedNode === nodeId
                                            ? `border-cyan-500 bg-gradient-to-r from-cyan-500/10 to-blue-500/10`
                                            : 'border-white/10 bg-white/5 hover:border-cyan-500/50'
                                            }`}
                                        onClick={() => {
                                            setSelectedNode(nodeId);
                                            pricingCalculator.setSelectedNode(nodeId);
                                        }}
                                    >
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-3 h-3 rounded-full ${selectedNode === nodeId ? 'bg-cyan-500' : 'bg-gray-500'
                                                    }`} />
                                                <div>
                                                    <h4 className="text-sm sm:text-base text-white font-medium">{node.name}</h4>
                                                    <p className="text-xs text-gray-400">
                                                        {node.location === 1 ? 'India' : 'Singapore'}
                                                    </p>
                                                </div>
                                            </div>
                                            {nodeProcessor && (
                                                <div className="ml-6 mt-1">
                                                    <div className="flex items-center gap-2">
                                                        <i className="fas fa-microchip text-blue-400 text-xs" />
                                                        <span className="text-xs text-gray-300 font-mono">
                                                            {nodeProcessor}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <i className="fas fa-tag text-cyan-400 text-xs" />
                                                        <span className="text-xs text-cyan-400 font-medium">
                                                            ₹{nodePrice}/GB RAM
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        {selectedNode === nodeId && (
                                            <div className="absolute top-2 right-2">
                                                <i className="fas fa-check text-cyan-500 text-sm" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Server Type Selection */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r ${colors.gradient} rounded-lg flex items-center justify-center`}>
                                <i className="fas fa-server text-white text-xs sm:text-sm" />
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-white">Server Type</h3>
                                <p className="text-xs sm:text-sm text-gray-400">Select your Minecraft server software</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            {Object.entries(serverTypes).map(([typeId, type]: [string, any]) => {
                                // Server type icons/logos with proper visual representation
                                const getServerTypeIcon = (id: string) => {
                                    switch (id.toLowerCase()) {
                                        case 'paper':
                                            return { emoji: '📄', color: 'from-red-500 to-orange-500', label: 'P' };
                                        case 'sponge':
                                            return { emoji: '🧽', color: 'from-yellow-500 to-amber-500', label: 'S' };
                                        case 'vanilla':
                                            return { emoji: '🎮', color: 'from-green-500 to-emerald-500', label: 'V' };
                                        case 'bungeecord':
                                            return { emoji: '🔗', color: 'from-blue-500 to-cyan-500', label: 'B' };
                                        default:
                                            return { emoji: '📦', color: 'from-gray-500 to-slate-500', label: '?' };
                                    }
                                };
                                const typeStyle = getServerTypeIcon(typeId);

                                return (
                                    <div
                                        key={typeId}
                                        className={`relative p-3 sm:p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 touch-manipulation ${selectedServerType === typeId
                                            ? `border-cyan-500 bg-gradient-to-r from-cyan-500/10 to-blue-500/10`
                                            : 'border-white/10 bg-white/5 hover:border-cyan-500/50'
                                            }`}
                                        onClick={() => setSelectedServerType(typeId)}
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className={`w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r ${typeStyle.color} rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden border border-white/20 shadow-lg`}>
                                                <span className="text-lg sm:text-xl">{typeStyle.emoji}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-sm sm:text-base text-white font-medium mb-1">{type.name}</h4>
                                                <p className="text-xs text-gray-400 leading-relaxed">{type.description}</p>
                                            </div>
                                        </div>
                                        {selectedServerType === typeId && (
                                            <div className="absolute top-2 right-2">
                                                <i className="fas fa-check text-cyan-500 text-sm" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Hardware Configuration */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6">
                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r ${colors.gradient} rounded-lg flex items-center justify-center`}>
                                <i className="fas fa-cogs text-white text-xs sm:text-sm" />
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-white">Hardware Configuration</h3>
                                <p className="text-xs sm:text-sm text-gray-400">Customize your server specifications</p>
                            </div>
                        </div>

                        <div className="space-y-4 sm:space-y-6">
                            {/* RAM Slider */}
                            <ConfigSlider
                                label={`RAM (₹${pricingInfo.ramPerGB}/GB)`}
                                icon="fas fa-memory"
                                value={config.ram}
                                min={1}
                                max={32}
                                step={1}
                                unit="GB"
                                price={pricingCalculator.calculateComponentCost('ram', config.ram, selectedNode)}
                                onChange={(value) => handleConfigChange('ram', value)}
                                marks={['1GB', '4GB', '8GB', '16GB', '32GB']}
                                theme={theme}
                            />

                            {/* CPU Slider */}
                            <ConfigSlider
                                label={`CPU Cores (₹${pricingInfo.cpuPerCore}/core)`}
                                icon="fas fa-microchip"
                                value={config.cpu}
                                min={1}
                                max={16}
                                step={1}
                                unit=""
                                price={pricingCalculator.calculateComponentCost('cpu', config.cpu, selectedNode)}
                                onChange={(value) => handleConfigChange('cpu', value)}
                                marks={['1', '2', '4', '8', '16']}
                                theme={theme}
                            />

                            {/* Storage Slider */}
                            <ConfigSlider
                                label={`NVMe Storage (₹${pricingInfo.storagePerGB}/GB)`}
                                icon="fas fa-hdd"
                                value={config.storage}
                                min={10}
                                max={50}
                                step={5}
                                unit="GB"
                                price={pricingCalculator.calculateComponentCost('storage', config.storage, selectedNode)}
                                onChange={(value) => handleConfigChange('storage', value)}
                                marks={['10GB', '20GB', '30GB', '40GB', '50GB']}
                                theme={theme}
                            />

                            {/* Backup Slots Slider */}
                            <ConfigSlider
                                label={`Backup Slots (₹${pricingInfo.backupPerSlot}/slot)`}
                                icon="fas fa-save"
                                value={config.backup}
                                min={1}
                                max={10}
                                step={1}
                                unit=""
                                price={pricingCalculator.calculateComponentCost('backup', config.backup, selectedNode)}
                                onChange={(value) => handleConfigChange('backup', value)}
                                marks={['1', '3', '5', '7', '10']}
                                theme={theme}
                            />

                            {/* Allocation Slots Slider */}
                            <ConfigSlider
                                label={`Allocations (₹${pricingInfo.allocationPerSlot}/slot)`}
                                icon="fas fa-network-wired"
                                value={config.allocation}
                                min={1}
                                max={5}
                                step={1}
                                unit=""
                                price={pricingCalculator.calculateComponentCost('allocation', config.allocation, selectedNode)}
                                onChange={(value) => handleConfigChange('allocation', value)}
                                marks={['1', '2', '3', '4', '5']}
                                theme={theme}
                            />
                        </div>
                    </div>

                    {/* Pricing Summary */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
                        <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>RAM ({config.ram}GB × ₹{pricingInfo.ramPerGB})</span>
                                <span>₹{pricing.ram}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>CPU ({config.cpu} cores × ₹{pricingInfo.cpuPerCore})</span>
                                <span>₹{pricing.cpu}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Storage ({config.storage}GB × ₹{pricingInfo.storagePerGB})</span>
                                <span>₹{pricing.storage}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Backups ({config.backup} × ₹{pricingInfo.backupPerSlot})</span>
                                <span>₹{pricing.backup}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Allocations ({config.allocation} × ₹{pricingInfo.allocationPerSlot})</span>
                                <span>₹{pricing.allocation}</span>
                            </div>
                            <div className="flex justify-between text-lg sm:text-xl font-bold text-white pt-2 sm:pt-3 border-t border-white/10">
                                <span>Total Monthly</span>
                                <span className={colors.text}>₹{pricing.total}</span>
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            size="lg"
                            loading={loading}
                            onClick={handleDeploy}
                            className={`w-full mb-3 sm:mb-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 py-3 sm:py-4 text-base sm:text-lg`}
                        >
                            <i className="fas fa-rocket" />
                            Deploy Server Now
                        </Button>

                        <div className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-4 text-xs sm:text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <i className="fas fa-clock text-cyan-400" />
                                <span>Ready in 60 seconds</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-shield-check text-cyan-400" />
                                <span>99.99% uptime SLA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Modal */}
            <MinecraftPaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                config={config}
                selectedNode={selectedNode}
                selectedServerType={selectedServerType}
                onSuccess={handlePaymentSuccess}
            />
        </div>
    );
};

export default MinecraftConfigurator;