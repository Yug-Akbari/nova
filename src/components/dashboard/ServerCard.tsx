'use client';

import React, { useState } from 'react';
import { Server } from '@/types';
import { apiClient } from '@/utils/api';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';

interface ServerCardProps {
    server: Server;
    onUpdate?: () => void;
}

const ServerCard: React.FC<ServerCardProps> = ({ server, onUpdate }) => {
    const [isLoading, setIsLoading] = useState(false);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active':
                return 'text-green-400 bg-green-400/20';
            case 'installing':
                return 'text-yellow-400 bg-yellow-400/20';
            case 'stopped':
                return 'text-gray-400 bg-gray-400/20';
            case 'error':
                return 'text-red-400 bg-red-400/20';
            default:
                return 'text-gray-400 bg-gray-400/20';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'active':
                return 'fas fa-play-circle';
            case 'installing':
                return 'fas fa-spinner fa-spin';
            case 'stopped':
                return 'fas fa-stop-circle';
            case 'error':
                return 'fas fa-exclamation-triangle';
            default:
                return 'fas fa-question-circle';
        }
    };

    const handlePowerAction = async (action: 'start' | 'stop' | 'restart') => {
        setIsLoading(true);
        try {
            await apiClient.serverPowerAction({ serverId: server.id, action });
            onUpdate?.();
        } catch (error) {
            console.error('Power action failed:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                        <i className="fas fa-server text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-white">{server.name}</h3>
                        <p className="text-sm text-gray-400">ID: {server.id}</p>
                    </div>
                </div>

                <div className={cn(
                    'px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2',
                    getStatusColor(server.status)
                )}>
                    <i className={getStatusIcon(server.status)} />
                    {server.status.charAt(0).toUpperCase() + server.status.slice(1)}
                </div>
            </div>

            {/* Server Details */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                {server.config && (
                    <>
                        <div>
                            <p className="text-xs text-gray-400 mb-1">RAM</p>
                            <p className="text-white font-medium">{server.config.ram}GB</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 mb-1">CPU</p>
                            <p className="text-white font-medium">{server.config.cpu} Cores</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 mb-1">Storage</p>
                            <p className="text-white font-medium">{server.config.storage}GB</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 mb-1">Players</p>
                            <p className="text-white font-medium">{server.config.players} Max</p>
                        </div>
                    </>
                )}

                {server.ip && (
                    <div className="col-span-2">
                        <p className="text-xs text-gray-400 mb-1">Connection</p>
                        <p className="text-white font-mono text-sm">
                            {server.ip}:{server.port || 25565}
                        </p>
                    </div>
                )}

                <div className="col-span-2">
                    <p className="text-xs text-gray-400 mb-1">Created</p>
                    <p className="text-white text-sm">{formatDate(server.createdAt)}</p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
                {server.status === 'active' && (
                    <>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handlePowerAction('stop')}
                            disabled={isLoading}
                            className="flex-1"
                        >
                            <i className="fas fa-stop" />
                            Stop
                        </Button>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handlePowerAction('restart')}
                            disabled={isLoading}
                            className="flex-1"
                        >
                            <i className="fas fa-redo" />
                            Restart
                        </Button>
                    </>
                )}

                {server.status === 'stopped' && (
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handlePowerAction('start')}
                        disabled={isLoading}
                        className="flex-1"
                    >
                        <i className="fas fa-play" />
                        Start
                    </Button>
                )}

                <Button
                    variant="secondary"
                    size="sm"
                    className="px-3"
                >
                    <i className="fas fa-cog" />
                </Button>
            </div>
        </div>
    );
};

export default ServerCard;