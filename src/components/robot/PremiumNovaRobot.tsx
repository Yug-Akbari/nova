'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { pricingCalculator } from '@/utils/pricing';
import { ServerConfig } from '@/types';

interface PremiumNovaRobotProps {
  config: ServerConfig;
  nodeId?: string;
  isBotConfig?: boolean; // Flag to indicate bot configuration
}

const PremiumNovaRobot: React.FC<PremiumNovaRobotProps> = ({ config, nodeId = '1', isBotConfig }) => {
  // Detect if this is bot config based on CPU value (bot uses percentage 25-200, minecraft uses cores 1-16)
  const isBot = isBotConfig ?? (config.cpu > 16);

  // Calculate total price based on config type
  const totalPrice = useMemo(() => {
    if (isBot) {
      // Bot pricing calculation - matches BotConfigurator exactly
      const basePrice = 150;
      const ramPrice = config.ram * 200;
      const cpuPrice = config.cpu * 2;
      const storagePrice = config.storage * 10;
      const botPrice = (config.players || 1) * 50;
      return Math.round(basePrice + ramPrice + cpuPrice + storagePrice + botPrice);
    } else {
      // Minecraft pricing
      return pricingCalculator.calculateTotalPrice(config, nodeId);
    }
  }, [config, nodeId, isBot]);

  // Different max prices for bot vs minecraft - adjusted for better robot image scaling
  // Bot: Nano=199, Micro=399, Small=699, Medium=1299 -> max around 2500
  // Minecraft: varies widely based on config
  const MAX_PRICE = isBot ? 1500 : 5500;
  const MIN_PRICE = isBot ? 150 : 200;

  const pricePercentage = useMemo(() => {
    // Normalize price to 0-100% range for better image distribution
    const normalizedPrice = Math.max(0, totalPrice - MIN_PRICE);
    const priceRange = MAX_PRICE - MIN_PRICE;
    return Math.min((normalizedPrice / priceRange) * 100, 100);
  }, [totalPrice, MAX_PRICE, MIN_PRICE]);

  // Calculate image index (1-10) based on price percentage with better distribution
  const imageIndex = useMemo(() => {
    // Use a more gradual mapping for better visual feedback
    // 0-10% = 1, 10-20% = 2, etc.
    const index = Math.ceil((pricePercentage / 100) * 10);
    return Math.max(1, Math.min(10, index || 1));
  }, [pricePercentage]);

  const [currentImage, setCurrentImage] = useState(imageIndex);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Smooth image transition when config changes
  useEffect(() => {
    if (currentImage !== imageIndex) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setCurrentImage(imageIndex);
        setTimeout(() => setIsTransitioning(false), 100);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [imageIndex, currentImage]);

  const imagePath = `/robot-img/robot (${currentImage}).png`;

  // Get tier info based on price
  const tierInfo = useMemo(() => {
    if (pricePercentage < 25) return { name: 'STARTER', color: 'from-blue-500 to-cyan-500', borderColor: 'border-blue-500/50', glowColor: 'rgba(59, 130, 246, 0.5)' };
    if (pricePercentage < 50) return { name: 'ADVANCED', color: 'from-green-500 to-emerald-500', borderColor: 'border-green-500/50', glowColor: 'rgba(34, 197, 94, 0.5)' };
    if (pricePercentage < 75) return { name: 'PRO', color: 'from-orange-500 to-amber-500', borderColor: 'border-orange-500/50', glowColor: 'rgba(249, 115, 22, 0.5)' };
    return { name: 'ELITE', color: 'from-purple-500 to-pink-500', borderColor: 'border-purple-500/50', glowColor: 'rgba(168, 85, 247, 0.5)' };
  }, [pricePercentage]);

  const upgradePercent = Math.round(pricePercentage);

  return (
    <div className="relative w-full max-w-[380px] mx-auto">
      {/* Main Card Container */}
      <div
        className={`relative rounded-2xl overflow-hidden border-2 ${tierInfo.borderColor} transition-all duration-500`}
        style={{
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(7, 11, 20, 0.98) 100%)',
          boxShadow: `0 0 40px ${tierInfo.glowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        {/* Top Accent Bar */}
        <div className={`h-1 w-full bg-gradient-to-r ${tierInfo.color}`} />

        {/* Corner Accents */}
        <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-white/20 rounded-tl-2xl" />
        <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-white/20 rounded-tr-2xl" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-white/20 rounded-bl-2xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-white/20 rounded-br-2xl" />

        {/* Tier Badge */}
        <div className="absolute top-4 left-4 z-20">
          <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${tierInfo.color} text-white text-xs font-bold tracking-wider shadow-lg`}>
            {tierInfo.name}
          </div>
        </div>

        {/* Upgrade Badge */}
        <div className="absolute top-4 right-4 z-20">
          <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white text-xs font-medium">
            <span className="text-gray-400">UPGRADES</span>{' '}
            <span className={`bg-gradient-to-r ${tierInfo.color} bg-clip-text text-transparent font-bold`}>
              {upgradePercent}%
            </span>
          </div>
        </div>

        {/* Robot Display Area */}
        <div className="relative pt-14 pb-4 px-4">
          {/* Background Glow */}
          <div
            className="absolute inset-0 transition-all duration-1000"
            style={{
              background: `radial-gradient(ellipse at center 40%, ${tierInfo.glowColor} 0%, transparent 60%)`,
              opacity: 0.6,
            }}
          />

          {/* Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
            }}
          />

          {/* Robot Image Container */}
          <div
            className="relative w-full aspect-square flex items-center justify-center"
            style={{ animation: 'robotFloat 4s ease-in-out infinite' }}
          >
            <img
              key={currentImage}
              src={imagePath}
              alt={`Server Configuration - ₹${totalPrice}`}
              className={`w-full h-full object-contain transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
              style={{
                filter: `drop-shadow(0 0 30px ${tierInfo.glowColor})`,
              }}
            />
          </div>

          {/* Scan Lines Effect */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            }}
          />
        </div>

        {/* Bottom Info Panel */}
        <div className="relative px-4 pb-4">
          <div
            className="rounded-xl p-4 border border-white/10"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Price Label */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                Server Price
              </span>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${tierInfo.color} animate-pulse`} />
                <span className="text-xs text-gray-400">LIVE</span>
              </div>
            </div>

            {/* Price Display */}
            <div className="text-center mb-4">
              <span className={`text-4xl font-bold bg-gradient-to-r ${tierInfo.color} bg-clip-text text-transparent`}>
                ₹{totalPrice.toLocaleString()}
              </span>
              <span className="text-gray-500 text-sm ml-1">/month</span>
            </div>

            {/* Progress Bar */}
            <div className="relative">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Power Level</span>
                <span>{upgradePercent}%</span>
              </div>
              <div className="h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
                <div
                  className={`h-full bg-gradient-to-r ${tierInfo.color} transition-all duration-700 relative`}
                  style={{ width: `${pricePercentage}%` }}
                >
                  {/* Animated Shine */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
                      animation: 'shimmer 2s infinite',
                    }}
                  />
                </div>
              </div>

              {/* Progress Markers */}
              <div className="flex justify-between mt-1">
                {[0, 25, 50, 75, 100].map((mark) => (
                  <div
                    key={mark}
                    className={`w-1 h-1 rounded-full ${pricePercentage >= mark ? 'bg-white/60' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Accent Bar */}
        <div className={`h-1 w-full bg-gradient-to-r ${tierInfo.color} opacity-50`} />
      </div>

      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes robotFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `
      }} />
    </div>
  );
};

export default PremiumNovaRobot;
