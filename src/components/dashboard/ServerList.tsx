'use client';

import React, { useState, useEffect } from 'react';
import { Server } from '@/types';
import { apiClient } from '@/utils/api';
import ServerCard from './ServerCard';
import Button from '@/components/ui/Button';

interface ServerListProps {
    onCreateServer?: () => void;
}

const ServerList: React.FC<ServerListProps> = ({ onCreateServer }) => {
    const [servers, setServers] = useState<Record<string, Server>>({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchServers = async () => {
        try {
            setIsLoading(true);
            const response = await apiClient.getUserServers();

            if (response.success && response.data) {
                setServers(response.data.servers);
                setError(null);
            } else {
                setError('Failed to fetch servers');
            }
        } catch (err) {
            setError('Failed to fetch servers');
            console.error('Error fetching servers:', err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchServers();
    }, []);

    const serverList = Object.values(servers);

    if (isLoading) {
        return (
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">Your Servers</h2>
                </div>

                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-gray-400">Loading servers...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-white">Your Servers</h2>
                    <Button variant="primary" size="sm" onClick={onCreateServer}>
                        <i className="fas fa-plus" />
                        Deploy Server
                    </Button>
                </div>

                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-red-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i className="fas fa-exclamation-triangle text-red-400 text-2xl" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Error Loading Servers</h3>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <Button variant="secondary" onClick={fetchServers}>
                        <i className="fas fa-redo" />
                        Try Again
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                    Your Servers {serverList.length > 0 && (
                        <span className="text-sm text-gray-400 font-normal">
                            ({serverList.length})
                        </span>
                    )}
                </h2>
                <Button variant="primary" size="sm" onClick={onCreateServer}>
                    <i className="fas fa-plus" />
                    Deploy Server
                </Button>
            </div>

            {serverList.length === 0 ? (
                /* Empty State */
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i className="fas fa-server text-gray-400 text-2xl" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">No servers yet</h3>
                    <p className="text-gray-400 mb-6">Deploy your first server to get started</p>
                    <Button variant="primary" onClick={onCreateServer}>
                        <i className="fas fa-rocket" />
                        Deploy Your First Server
                    </Button>
                </div>
            ) : (
                /* Server Grid */
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {serverList.map((server) => (
                        <ServerCard
                            key={server.id}
                            server={server}
                            onUpdate={fetchServers}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ServerList;