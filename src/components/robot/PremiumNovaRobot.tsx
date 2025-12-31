'use client';

import React, { useMemo } from 'react';
import { ServerConfig } from '@/types';

interface PremiumNovaRobotProps {
    config: ServerConfig;
    size?: 'sm' | 'md' | 'lg';
    interactive?: boolean;
    showStats?: boolean;
}

// Tier calculation helpers
const getTier = (value: number, thresholds: { medium: number; high: number; ultra: number }) => {
    if (value >= thresholds.ultra) return 'ultra';
    if (value >= thresholds.high) return 'high';
    if (value >= thresholds.medium) return 'medium';
    return 'low';
};

const TIER_THRESHOLDS = {
    ram: { medium: 8, high: 16, ultra: 24 },
    cpu: { medium: 4, high: 8, ultra: 12 },
    storage: { medium: 100, high: 250, ultra: 500 },
    players: { medium: 50, high: 150, ultra: 300 }
};

// Tier color mapping
const TIER_COLORS = {
    low: 'rgb(71, 85, 105)', // slate-600
    medium: 'rgb(59, 130, 246)', // blue-500
    high: 'rgb(6, 182, 212)', // cyan-500
    ultra: 'rgb(255, 255, 255)' // white
};

const PremiumNovaRobot: React.FC<PremiumNovaRobotProps> = ({
    config,
    size = 'md',
    interactive = false,
    showStats = false
}) => {
    // Calculate tiers for each resource
    const tiers = useMemo(() => ({
        ram: getTier(config.ram, TIER_THRESHOLDS.ram),
        cpu: getTier(config.cpu, TIER_THRESHOLDS.cpu),
        storage: getTier(config.storage, TIER_THRESHOLDS.storage),
        players: getTier(config.players, TIER_THRESHOLDS.players)
    }), [config]);

    // Calculate overall power level
    const powerLevel = useMemo(() => {
        const ramScore = (config.ram / 32) * 25;
        const cpuScore = (config.cpu / 16) * 25;
        const storageScore = (config.storage / 1000) * 25;
        const playersScore = (config.players / 500) * 25;
        return Math.round(ramScore + cpuScore + storageScore + playersScore);
    }, [config]);

    // Size classes
    const sizeClasses = {
        sm: 'w-48 h-64',
        md: 'w-64 h-80',
        lg: 'w-80 h-96'
    };

    return (
        <div className={`robot-container relative ${sizeClasses[size]} mx-auto`}>
            {/* Robot Wrapper */}
            <div className="relative w-full h-full flex flex-col items-center justify-center">

                {/* Signal Mast (Players) */}
                <div
                    className="relative mb-2"
                    style={{
                        height: `${Math.min(config.players / 10 + 20, 60)}px`,
                        color: TIER_COLORS[tiers.players]
                    }}
                >
                    {/* Mast Base */}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3 h-4 bg-gradient-to-b from-slate-600 to-slate-700 rounded-t-sm shadow-inner" />

                    {/* Mast Rod */}
                    <div
                        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-t from-slate-500 to-current rounded-full shadow-glow"
                        style={{ height: `${Math.min(config.players / 10 + 10, 40)}px` }}
                    />

                    {/* Signal Rings */}
                    {Array.from({ length: Math.min(Math.floor(config.players / 50) + 1, 4) }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute left-1/2 transform -translate-x-1/2 border-2 rounded-full animate-pulse"
                            style={{
                                width: `${(i + 1) * 8}px`,
                                height: `${(i + 1) * 8}px`,
                                top: `${10 + i * 8}px`,
                                borderColor: TIER_COLORS[tiers.players],
                                opacity: 0.6 - i * 0.1,
                                animationDelay: `${i * 0.2}s`
                            }}
                        />
                    ))}
                </div>

                {/* Head Module */}
                <div className="relative mb-4">
                    {/* Head Shell */}
                    <div className="w-16 h-12 bg-gradient-to-b from-slate-700 to-slate-800 rounded-lg shadow-2xl border border-slate-600">
                        {/* Eyes */}
                        <div className="flex justify-between items-center h-full px-3">
                            <div
                                className="w-2 h-2 rounded-full shadow-glow animate-pulse"
                                style={{
                                    backgroundColor: TIER_COLORS[tiers.ram],
                                    boxShadow: `0 0 8px ${TIER_COLORS[tiers.ram]}`
                                }}
                            />
                            <div
                                className="w-2 h-2 rounded-full shadow-glow animate-pulse"
                                style={{
                                    backgroundColor: TIER_COLORS[tiers.ram],
                                    boxShadow: `0 0 8px ${TIER_COLORS[tiers.ram]}`,
                                    animationDelay: '0.5s'
                                }}
                            />
                        </div>
                    </div>

                    {/* Head Vents */}
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="w-1 h-2 bg-slate-600 rounded-b-sm" />
                        ))}
                    </div>
                </div>

                {/* Power Core (RAM) */}
                <div className="relative mb-6">
                    {/* Outer Casing */}
                    <div className="w-20 h-20 bg-gradient-to-br from-slate-800 to-slate-900 rounded-full shadow-2xl border-2 border-slate-600 relative overflow-hidden">
                        {/* Inner Core */}
                        <div
                            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full shadow-glow animate-pulse"
                            style={{
                                width: `${Math.min(config.ram * 2 + 20, 60)}px`,
                                height: `${Math.min(config.ram * 2 + 20, 60)}px`,
                                backgroundColor: TIER_COLORS[tiers.ram],
                                boxShadow: `0 0 ${Math.min(config.ram + 10, 30)}px ${TIER_COLORS[tiers.ram]}`,
                                opacity: 0.8
                            }}
                        />

                        {/* Energy Rings */}
                        {Array.from({ length: Math.min(Math.floor(config.ram / 8) + 1, 3) }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border rounded-full animate-spin"
                                style={{
                                    width: `${30 + i * 15}px`,
                                    height: `${30 + i * 15}px`,
                                    borderColor: TIER_COLORS[tiers.ram],
                                    borderWidth: '1px',
                                    opacity: 0.3,
                                    animationDuration: `${3 + i}s`
                                }}
                            />
                        ))}
                    </div>

                    {/* Core Vents */}
                    <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="w-3 h-1 bg-slate-600 rounded-r-sm mb-1" />
                        ))}
                    </div>
                    <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="w-3 h-1 bg-slate-600 rounded-l-sm mb-1" />
                        ))}
                    </div>
                </div>

                {/* Mechanical Arms (CPU) */}
                <div className="absolute top-1/2 left-0 right-0 flex justify-between items-center px-2 transform -translate-y-4">
                    {/* Left Arm */}
                    <div className="relative">
                        <div
                            className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-lg shadow-lg border border-slate-500 relative overflow-hidden"
                            style={{
                                width: `${Math.min(config.cpu * 3 + 15, 45)}px`,
                                height: `${Math.min(config.cpu * 2 + 12, 24)}px`,
                                transform: `rotate(-15deg)`
                            }}
                        >
                            {/* Arm Segments */}
                            {Array.from({ length: Math.min(Math.floor(config.cpu / 2) + 1, 4) }).map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute top-1/2 transform -translate-y-1/2 w-1 bg-gradient-to-b from-slate-400 to-slate-500 rounded-full"
                                    style={{
                                        left: `${(i + 1) * 20}%`,
                                        height: '80%'
                                    }}
                                />
                            ))}

                            {/* Energy Lines */}
                            {tiers.cpu !== 'low' && (
                                <div
                                    className="absolute top-1/2 left-2 right-2 h-0.5 rounded-full animate-pulse"
                                    style={{
                                        backgroundColor: TIER_COLORS[tiers.cpu],
                                        boxShadow: `0 0 4px ${TIER_COLORS[tiers.cpu]}`,
                                        transform: 'translateY(-50%)'
                                    }}
                                />
                            )}
                        </div>

                        {/* Arm Joint */}
                        <div
                            className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full border-2 border-slate-500"
                            style={{ backgroundColor: TIER_COLORS[tiers.cpu] }}
                        />
                    </div>

                    {/* Right Arm */}
                    <div className="relative">
                        <div
                            className="bg-gradient-to-l from-slate-700 to-slate-600 rounded-lg shadow-lg border border-slate-500 relative overflow-hidden"
                            style={{
                                width: `${Math.min(config.cpu * 3 + 15, 45)}px`,
                                height: `${Math.min(config.cpu * 2 + 12, 24)}px`,
                                transform: `rotate(15deg)`
                            }}
                        >
                            {/* Arm Segments */}
                            {Array.from({ length: Math.min(Math.floor(config.cpu / 2) + 1, 4) }).map((_, i) => (
                                <div
                                    key={i}
                                    className="absolute top-1/2 transform -translate-y-1/2 w-1 bg-gradient-to-b from-slate-400 to-slate-500 rounded-full"
                                    style={{
                                        right: `${(i + 1) * 20}%`,
                                        height: '80%'
                                    }}
                                />
                            ))}

                            {/* Energy Lines */}
                            {tiers.cpu !== 'low' && (
                                <div
                                    className="absolute top-1/2 left-2 right-2 h-0.5 rounded-full animate-pulse"
                                    style={{
                                        backgroundColor: TIER_COLORS[tiers.cpu],
                                        boxShadow: `0 0 4px ${TIER_COLORS[tiers.cpu]}`,
                                        transform: 'translateY(-50%)',
                                        animationDelay: '0.3s'
                                    }}
                                />
                            )}
                        </div>

                        {/* Arm Joint */}
                        <div
                            className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full border-2 border-slate-500"
                            style={{ backgroundColor: TIER_COLORS[tiers.cpu] }}
                        />
                    </div>
                </div>

                {/* Data Vault (Storage) */}
                <div className="relative mt-4">
                    <div
                        className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg shadow-2xl border border-slate-600 relative overflow-hidden"
                        style={{
                            width: `${Math.min(config.storage / 10 + 40, 80)}px`,
                            height: `${Math.min(config.storage / 20 + 20, 40)}px`
                        }}
                    >
                        {/* Server Rack Lines */}
                        {Array.from({ length: Math.min(Math.floor(config.storage / 100) + 2, 6) }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute left-2 right-2 h-0.5 bg-slate-600 rounded-full"
                                style={{
                                    top: `${(i + 1) * (100 / (Math.min(Math.floor(config.storage / 100) + 2, 6) + 1))}%`
                                }}
                            />
                        ))}

                        {/* Glowing Seams */}
                        {tiers.storage !== 'low' && (
                            <>
                                <div
                                    className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-0.5 animate-pulse"
                                    style={{
                                        backgroundColor: TIER_COLORS[tiers.storage],
                                        boxShadow: `0 0 6px ${TIER_COLORS[tiers.storage]}`,
                                        opacity: 0.6
                                    }}
                                />
                                <div
                                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0.5 h-full animate-pulse"
                                    style={{
                                        backgroundColor: TIER_COLORS[tiers.storage],
                                        boxShadow: `0 0 6px ${TIER_COLORS[tiers.storage]}`,
                                        opacity: 0.4,
                                        animationDelay: '0.5s'
                                    }}
                                />
                            </>
                        )}

                        {/* Storage Indicators */}
                        <div className="absolute bottom-1 left-1 right-1 flex justify-between">
                            {Array.from({ length: Math.min(Math.floor(config.storage / 200) + 1, 4) }).map((_, i) => (
                                <div
                                    key={i}
                                    className="w-1 h-1 rounded-full animate-pulse"
                                    style={{
                                        backgroundColor: TIER_COLORS[tiers.storage],
                                        animationDelay: `${i * 0.2}s`
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Base Platform */}
                <div className="relative mt-4">
                    <div className="w-24 h-6 bg-gradient-to-b from-slate-700 to-slate-800 rounded-lg shadow-2xl border border-slate-600 relative">
                        {/* Base Supports */}
                        <div className="absolute -bottom-2 left-2 w-2 h-3 bg-slate-600 rounded-b-sm" />
                        <div className="absolute -bottom-2 right-2 w-2 h-3 bg-slate-600 rounded-b-sm" />

                        {/* Power Indicator */}
                        <div
                            className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-1 rounded-full animate-pulse"
                            style={{
                                backgroundColor: powerLevel > 70 ? TIER_COLORS.ultra : powerLevel > 40 ? TIER_COLORS.high : TIER_COLORS.medium,
                                boxShadow: `0 0 4px currentColor`
                            }}
                        />
                    </div>
                </div>

                {/* Ultra Tier Effects */}
                {(tiers.ram === 'ultra' || tiers.cpu === 'ultra' || tiers.storage === 'ultra' || tiers.players === 'ultra') && (
                    <div className="absolute inset-0 pointer-events-none">
                        {/* Subtle Vibration Effect */}
                        <div
                            className="absolute inset-0 rounded-full opacity-20 animate-pulse"
                            style={{
                                background: `radial-gradient(circle, ${TIER_COLORS.ultra} 0%, transparent 70%)`,
                                filter: 'blur(20px)'
                            }}
                        />
                    </div>
                )}
            </div>

            {/* Stats Display */}
            {showStats && (
                <div className="absolute -bottom-16 left-0 right-0 text-center">
                    <div className="bg-black/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/10">
                        <div className="text-sm text-gray-300 mb-1">Power Level</div>
                        <div className="text-lg font-bold text-white">{powerLevel}%</div>
                        <div className="flex justify-center gap-2 mt-2">
                            {Object.entries(tiers).map(([key, tier]) => (
                                <div
                                    key={key}
                                    className="w-2 h-2 rounded-full"
                                    style={{ backgroundColor: TIER_COLORS[tier] }}
                                    title={`${key}: ${tier}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PremiumNovaRobot;