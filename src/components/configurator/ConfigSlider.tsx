'use client';

import React from 'react';
import { ConfigSliderProps } from '@/types';
import { cn } from '@/utils/cn';

const ConfigSlider: React.FC<ConfigSliderProps> = ({
    label,
    icon,
    value,
    min,
    max,
    step,
    unit = '',
    price,
    onChange,
    marks = [],
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(parseInt(e.target.value));
    };

    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-primary-500/30 transition-all duration-300">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <label className="flex items-center gap-3 text-white font-semibold">
                    <i className={cn('text-primary-500', icon)} />
                    <span>
                        {label}: <span className="text-primary-400">{value}{unit}</span>
                    </span>
                </label>
                <div className="text-accent-400 font-semibold">
                    +₹{price}/mo
                </div>
            </div>

            {/* Slider Container */}
            <div className="relative">
                {/* Custom Slider */}
                <div className="relative">
                    <input
                        type="range"
                        min={min}
                        max={max}
                        step={step}
                        value={value}
                        onChange={handleChange}
                        className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer slider-thumb"
                        style={{
                            background: `linear-gradient(to right, rgb(59 130 246) 0%, rgb(59 130 246) ${percentage}%, rgba(255,255,255,0.1) ${percentage}%, rgba(255,255,255,0.1) 100%)`
                        }}
                    />
                </div>

                {/* Marks */}
                {marks.length > 0 && (
                    <div className="flex justify-between mt-2 px-2">
                        {marks.map((mark, index) => (
                            <span
                                key={index}
                                className="text-xs text-gray-500 font-medium"
                            >
                                {mark}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, rgb(59 130 246), rgb(139 92 246));
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          transition: all 0.2s ease;
        }

        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
        }

        .slider-thumb::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, rgb(59 130 246), rgb(139 92 246));
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
      `}</style>
        </div>
    );
};

export default ConfigSlider;