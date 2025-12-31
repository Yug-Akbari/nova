'use client';

import React from 'react';
import { Server } from '@/types';

interface StatsGridProps {
    servers: Record<string, Server>;
}

const StatsGrid: React.FC<StatsGridProps> = ({ servers }) => {
    const serverList = Object.values(servers);

    const stats = {
        activeServers: serverList.filter(s => s.status === 'active').length,
        totalServers: serverList.length,
        uptime: '99.9%', // This would come from monitoring data
        totalPlayers: serverList.reduce((sum, server) => {
            return sum + (server.config?.players || 0);
        }, 0),
        monthlyCost: serverList.reduce((sum, server) => {
            // Calculate based on server configuration
            // This is a simplified calculation
            const baseCost = 299;
            const ramCost = Math.max(0, (server.config?.ram || 2) - 2) * 75;
            const cpuCost = Math.max(0, (server.config?.cpu || 2) - 2) * 50;
            const storageCost = Math.max(0, (server.config?.storage || 25) - 25) * 2;
            return sum + baseCost + ramCost + cpuCost + storageCost;
        }, 0)
    };

    const statCards = [
        {
            title: 'Active Servers',
            value: stats.activeServers,
            total: stats.totalServers,
            icon: 'fas fa-server',
            color: 'primary',
            bgColor: 'bg-primary-500/20',
            textColor: 'text-primary-400',
        },
        {
            title: 'Uptime',
            value: stats.uptime,
            icon: 'fas fa-chart-line',
            color: 'green',
            bgColor: 'bg-green-500/20',
            textColor: 'text-green-400',
        },
        {
            title: 'Total Players',
            value: stats.totalPlayers,
            icon: 'fas fa-users',
            color: 'accent',
            bgColor: 'bg-accent-500/20',
            textColor: 'text-accent-400',
        },
        {
            title: 'Monthly Cost',
            value: `₹${stats.monthlyCost.toLocaleString()}`,
            icon: 'fas fa-credit-card',
            color: 'secondary',
            bgColor: 'bg-secondary-500/20',
            textColor: 'text-secondary-400',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
                <div
                    key={index}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
                >
                    <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                            <i className={`${stat.icon} ${stat.textColor}`} />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">
                                {stat.value}
                                {stat.total !== undefined && (
                                    <span className="text-sm text-gray-400 font-normal">
                                        /{stat.total}
                                    </span>
                                )}
                            </p>
                            <p className="text-sm text-gray-400">{stat.title}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default StatsGrid;