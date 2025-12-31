'use client';

import React, { useState, useCallback, useMemo } from 'react';
import styles from './RobotConfigurator.module.css';

// Tier calculation helpers
const getTier = (value, thresholds) => {
    if (value >= thresholds.ultra) return 'ultra';
    if (value >= thresholds.high) return 'high';
    if (value >= thresholds.medium) return 'medium';
    return 'low';
};

const TIER_THRESHOLDS = {
    ram: { medium: 4, high: 8, ultra: 16 },
    cpu: { medium: 2, high: 4, ultra: 6 },
    storage: { medium: 50, high: 100, ultra: 150 },
    players: { medium: 20, high: 50, ultra: 100 }
};

const RobotConfigurator = ({ onConfigChange }) => {
    const [config, setConfig] = useState({
        ram: 2,
        cpu: 1,
        storage: 25,
        players: 10
    });

    // Calculate tiers for each resource
    const tiers = useMemo(() => ({
        ram: getTier(config.ram, TIER_THRESHOLDS.ram),
        cpu: getTier(config.cpu, TIER_THRESHOLDS.cpu),
        storage: getTier(config.storage, TIER_THRESHOLDS.storage),
        players: getTier(config.players, TIER_THRESHOLDS.players)
    }), [config]);

    // Handle configuration changes
    const handleConfigChange = useCallback((key, value) => {
        const newConfig = { ...config, [key]: value };
        setConfig(newConfig);
        onConfigChange?.(newConfig);
    }, [config, onConfigChange]);

    // Calculate estimated price
    const estimatedPrice = useMemo(() => {
        const basePrice = 299;
        const ramMultiplier = config.ram * 50;
        const cpuMultiplier = config.cpu * 75;
        const storageMultiplier = config.storage * 2;
        const playersMultiplier = config.players * 1;

        return Math.round(basePrice + ramMultiplier + cpuMultiplier + storageMultiplier + playersMultiplier);
    }, [config]);

    return (
        <div className={styles.configurator}>
            {/* Robot Visual */}
            <div className={styles.robotSection}>
                <div className={styles.robotWrapper}>
                    {/* Antenna - Player Slots */}
                    <div
                        className={`${styles.antenna} ${styles[`antenna--${tiers.players}`]}`}
                        style={{
                            '--antenna-height': `${Math.min(config.players / 10, 20)}px`,
                            '--signal-intensity': config.players / 200
                        }}
                    >
                        <div className={styles.antennaBase}></div>
                        <div className={styles.antennaRod}></div>
                        <div className={styles.signalPulse}></div>
                    </div>

                    {/* Head */}
                    <div className={styles.head}>
                        <div className={styles.eyes}>
                            <div className={`${styles.eye} ${styles.eyeLeft}`}></div>
                            <div className={`${styles.eye} ${styles.eyeRight}`}></div>
                        </div>
                    </div>

                    {/* Core/Chest - RAM Power */}
                    <div
                        className={`${styles.core} ${styles[`core--${tiers.ram}`]}`}
                        style={{
                            '--core-intensity': config.ram / 32,
                            '--core-pulse-speed': Math.max(0.5, 2 - (config.ram / 16))
                        }}
                    >
                        <div className={styles.coreCenter}></div>
                        <div className={styles.coreRings}></div>
                    </div>

                    {/* Arms - CPU Strength */}
                    <div className={styles.arms}>
                        <div
                            className={`${styles.arm} ${styles.armLeft} ${styles[`arm--${tiers.cpu}`]}`}
                            style={{
                                '--arm-width': `${Math.min(config.cpu * 8 + 20, 60)}px`,
                                '--arm-strength': config.cpu / 8
                            }}
                        >
                            <div className={styles.armSegment}></div>
                            <div className={styles.armJoint}></div>
                        </div>
                        <div
                            className={`${styles.arm} ${styles.armRight} ${styles[`arm--${tiers.cpu}`]}`}
                            style={{
                                '--arm-width': `${Math.min(config.cpu * 8 + 20, 60)}px`,
                                '--arm-strength': config.cpu / 8
                            }}
                        >
                            <div className={styles.armSegment}></div>
                            <div className={styles.armJoint}></div>
                        </div>
                    </div>

                    {/* Backpack - Storage */}
                    <div
                        className={`${styles.backpack} ${styles[`backpack--${tiers.storage}`]}`}
                        style={{
                            '--backpack-size': Math.min(config.storage / 10 + 40, 120),
                            '--storage-level': config.storage / 200
                        }}
                    >
                        <div className={styles.backpackMain}></div>
                        <div className={styles.backpackCompartments}></div>
                    </div>

                    {/* Base/Legs */}
                    <div className={styles.base}>
                        <div className={styles.leg}></div>
                        <div className={styles.leg}></div>
                    </div>
                </div>

                {/* Status Display */}
                <div className={styles.statusDisplay}>
                    <div className={styles.statusItem}>
                        <span className={styles.statusLabel}>Power Level</span>
                        <span className={styles.statusValue}>
                            {Math.round((config.ram + config.cpu + config.storage / 10 + config.players / 10) / 4 * 100)}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Configuration Panel */}
            <div className={styles.configPanel}>
                <h2 className={styles.configTitle}>Configure Your Server</h2>

                {/* RAM Slider */}
                <div className={styles.configGroup}>
                    <label className={styles.configLabel}>
                        RAM: {config.ram} GB
                        <span className={styles.tierBadge}>{tiers.ram}</span>
                    </label>
                    <input
                        type="range"
                        min="1"
                        max="32"
                        value={config.ram}
                        onChange={(e) => handleConfigChange('ram', parseInt(e.target.value))}
                        className={`${styles.slider} ${styles[`slider--${tiers.ram}`]}`}
                    />
                    <div className={styles.sliderLabels}>
                        <span>1 GB</span>
                        <span>32 GB</span>
                    </div>
                </div>

                {/* CPU Slider */}
                <div className={styles.configGroup}>
                    <label className={styles.configLabel}>
                        CPU: {config.cpu} Cores
                        <span className={styles.tierBadge}>{tiers.cpu}</span>
                    </label>
                    <input
                        type="range"
                        min="1"
                        max="8"
                        value={config.cpu}
                        onChange={(e) => handleConfigChange('cpu', parseInt(e.target.value))}
                        className={`${styles.slider} ${styles[`slider--${tiers.cpu}`]}`}
                    />
                    <div className={styles.sliderLabels}>
                        <span>1 Core</span>
                        <span>8 Cores</span>
                    </div>
                </div>

                {/* Storage Slider */}
                <div className={styles.configGroup}>
                    <label className={styles.configLabel}>
                        Storage: {config.storage} GB
                        <span className={styles.tierBadge}>{tiers.storage}</span>
                    </label>
                    <input
                        type="range"
                        min="10"
                        max="200"
                        value={config.storage}
                        onChange={(e) => handleConfigChange('storage', parseInt(e.target.value))}
                        className={`${styles.slider} ${styles[`slider--${tiers.storage}`]}`}
                    />
                    <div className={styles.sliderLabels}>
                        <span>10 GB</span>
                        <span>200 GB</span>
                    </div>
                </div>

                {/* Players Slider */}
                <div className={styles.configGroup}>
                    <label className={styles.configLabel}>
                        Players: {config.players}
                        <span className={styles.tierBadge}>{tiers.players}</span>
                    </label>
                    <input
                        type="range"
                        min="5"
                        max="200"
                        value={config.players}
                        onChange={(e) => handleConfigChange('players', parseInt(e.target.value))}
                        className={`${styles.slider} ${styles[`slider--${tiers.players}`]}`}
                    />
                    <div className={styles.sliderLabels}>
                        <span>5 Players</span>
                        <span>200 Players</span>
                    </div>
                </div>

                {/* Price Display */}
                <div className={styles.priceSection}>
                    <div className={styles.priceLabel}>Estimated Monthly Cost</div>
                    <div className={styles.priceValue}>₹{estimatedPrice}</div>
                    <div className={styles.priceNote}>+ 18% GST</div>
                </div>

                {/* Deploy Button */}
                <button className={styles.deployButton}>
                    Deploy Server
                    <span className={styles.deployIcon}>🚀</span>
                </button>
            </div>
        </div>
    );
};

export default RobotConfigurator;