'use client';

import React from 'react';
import Button from '@/components/ui/Button';

interface QuickActionsProps {
    onCreateServer?: () => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onCreateServer }) => {
    const actions = [
        {
            title: 'Deploy Server',
            description: 'Create a new Minecraft server',
            icon: 'fas fa-rocket',
            color: 'primary',
            onClick: onCreateServer,
        },
        {
            title: 'Account Settings',
            description: 'Manage your account',
            icon: 'fas fa-cog',
            color: 'secondary',
            onClick: () => console.log('Account settings'),
        },
        {
            title: 'Billing',
            description: 'View invoices and payments',
            icon: 'fas fa-credit-card',
            color: 'accent',
            onClick: () => console.log('Billing'),
        },
        {
            title: 'Support',
            description: 'Get help from our team',
            icon: 'fas fa-headset',
            color: 'green',
            onClick: () => console.log('Support'),
        },
        {
            title: 'Documentation',
            description: 'Learn how to use Nova Nodes',
            icon: 'fas fa-book',
            color: 'purple',
            onClick: () => window.open('https://docs.novanodes.com', '_blank'),
        },
        {
            title: 'API Access',
            description: 'Manage API keys',
            icon: 'fas fa-key',
            color: 'orange',
            onClick: () => console.log('API Access'),
        },
    ];

    const getColorClasses = (color: string) => {
        const colorMap = {
            primary: 'bg-primary-500/20 text-primary-400 hover:bg-primary-500/30',
            secondary: 'bg-secondary-500/20 text-secondary-400 hover:bg-secondary-500/30',
            accent: 'bg-accent-500/20 text-accent-400 hover:bg-accent-500/30',
            green: 'bg-green-500/20 text-green-400 hover:bg-green-500/30',
            purple: 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30',
            orange: 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30',
        };
        return colorMap[color as keyof typeof colorMap] || colorMap.primary;
    };

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Quick Actions</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {actions.map((action, index) => (
                    <button
                        key={index}
                        onClick={action.onClick}
                        className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-left group"
                    >
                        <div className="flex items-start gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${getColorClasses(action.color)}`}>
                                <i className={action.icon} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-white font-medium group-hover:text-primary-400 transition-colors">
                                    {action.title}
                                </h4>
                                <p className="text-sm text-gray-400 mt-1">
                                    {action.description}
                                </p>
                            </div>
                            <i className="fas fa-arrow-right text-gray-400 group-hover:text-primary-400 transition-colors text-sm mt-1" />
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuickActions;