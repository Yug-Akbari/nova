'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

interface QuickActionsProps {
    onCreateServer?: () => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onCreateServer }) => {
    const actions = [
        {
            title: 'Deploy Server',
            description: 'Launch a new Minecraft server instantly',
            icon: 'fas fa-rocket',
            color: 'primary',
            onClick: onCreateServer,
            featured: true,
        },
        {
            title: 'Server Templates',
            description: 'Use pre-configured server setups',
            icon: 'fas fa-layer-group',
            color: 'blue',
            onClick: () => console.log('Server templates'),
        },
        {
            title: 'Backup Manager',
            description: 'Manage server backups and restores',
            icon: 'fas fa-database',
            color: 'green',
            onClick: () => console.log('Backup manager'),
        },
        {
            title: 'Performance Monitor',
            description: 'View real-time server metrics',
            icon: 'fas fa-tachometer-alt',
            color: 'purple',
            onClick: () => console.log('Performance monitor'),
        },
        {
            title: 'Plugin Manager',
            description: 'Install and manage server plugins',
            icon: 'fas fa-puzzle-piece',
            color: 'orange',
            onClick: () => console.log('Plugin manager'),
        },
        {
            title: 'File Manager',
            description: 'Access server files and configurations',
            icon: 'fas fa-folder-open',
            color: 'cyan',
            onClick: () => window.open('https://portal.novanodes.space', '_blank'),
        },
        {
            title: 'Account Settings',
            description: 'Manage your account preferences',
            icon: 'fas fa-cog',
            color: 'secondary',
            onClick: () => console.log('Account settings'),
        },
        {
            title: 'Billing & Usage',
            description: 'View invoices and usage statistics',
            icon: 'fas fa-credit-card',
            color: 'accent',
            onClick: () => console.log('Billing'),
        },
        {
            title: 'API Documentation',
            description: 'Integrate with our powerful API',
            icon: 'fas fa-code',
            color: 'indigo',
            onClick: () => window.open('https://docs.novanodes.com/api', '_blank'),
        },
        {
            title: 'Support Center',
            description: 'Get help from our expert team',
            icon: 'fas fa-headset',
            color: 'pink',
            onClick: () => window.open('https://discord.gg/novanodes', '_blank'),
        },
        {
            title: 'Status Page',
            description: 'Check system status and uptime',
            icon: 'fas fa-heartbeat',
            color: 'red',
            onClick: () => window.open('/status', '_blank'),
        },
        {
            title: 'Community',
            description: 'Join our Discord community',
            icon: 'fab fa-discord',
            color: 'violet',
            onClick: () => window.open('https://discord.gg/novanodes', '_blank'),
        },
    ];

    const getColorClasses = (color: string, featured: boolean = false) => {
        const colorMap = {
            primary: featured
                ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:from-primary-400 hover:to-secondary-400'
                : 'bg-primary-500/20 text-primary-400 hover:bg-primary-500/30',
            secondary: 'bg-secondary-500/20 text-secondary-400 hover:bg-secondary-500/30',
            accent: 'bg-accent-500/20 text-accent-400 hover:bg-accent-500/30',
            green: 'bg-green-500/20 text-green-400 hover:bg-green-500/30',
            blue: 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30',
            purple: 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30',
            orange: 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30',
            cyan: 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30',
            indigo: 'bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30',
            pink: 'bg-pink-500/20 text-pink-400 hover:bg-pink-500/30',
            red: 'bg-red-500/20 text-red-400 hover:bg-red-500/30',
            violet: 'bg-violet-500/20 text-violet-400 hover:bg-violet-500/30',
        };
        return colorMap[color as keyof typeof colorMap] || colorMap.primary;
    };

    const featuredActions = actions.filter(action => action.featured);
    const regularActions = actions.filter(action => !action.featured);

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white font-display">Quick Actions</h3>
                <div className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full">
                    {actions.length} available
                </div>
            </div>

            {/* Featured Actions */}
            {featuredActions.length > 0 && (
                <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-300 mb-3">Featured</h4>
                    <div className="space-y-3">
                        {featuredActions.map((action, index) => (
                            <button
                                key={`featured-${index}`}
                                onClick={action.onClick}
                                className={`w-full p-4 rounded-xl border border-white/10 transition-all duration-300 text-left group ${getColorClasses(action.color, action.featured)}`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white/10">
                                        <i className={`${action.icon} text-xl`} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold mb-1 group-hover:translate-x-1 transition-transform">
                                            {action.title}
                                        </h4>
                                        <p className="text-sm opacity-90">
                                            {action.description}
                                        </p>
                                    </div>
                                    <i className="fas fa-arrow-right opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Regular Actions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {regularActions.map((action, index) => (
                    <button
                        key={index}
                        onClick={action.onClick}
                        className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-left group"
                    >
                        <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${getColorClasses(action.color)}`}>
                                <i className={action.icon} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-white font-medium group-hover:text-primary-400 transition-colors text-sm">
                                    {action.title}
                                </h4>
                                <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                                    {action.description}
                                </p>
                            </div>
                            <i className="fas fa-arrow-right text-gray-400 group-hover:text-primary-400 transition-colors text-xs mt-1 opacity-0 group-hover:opacity-100" />
                        </div>
                    </button>
                ))}
            </div>

            {/* Quick Links */}
            <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-sm font-medium text-gray-300 mb-3">Quick Links</h4>
                <div className="flex flex-wrap gap-2">
                    <Link href="/minecraft" className="text-xs bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-colors">
                        Minecraft Hosting
                    </Link>
                    <Link href="/bot" className="text-xs bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-colors">
                        Bot Hosting
                    </Link>
                    <Link href="/vps" className="text-xs bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-colors">
                        VPS Servers
                    </Link>
                    <Link href="/status" className="text-xs bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white px-3 py-2 rounded-lg transition-colors">
                        System Status
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default QuickActions;