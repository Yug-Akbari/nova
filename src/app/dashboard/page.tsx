'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/utils/api';
import { Server } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import ServerConfigurator from '@/components/configurator/ServerConfigurator';
import ServerList from '@/components/dashboard/ServerList';
import StatsGrid from '@/components/dashboard/StatsGrid';
import QuickActions from '@/components/dashboard/QuickActions';

const DashboardPage: React.FC = () => {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout } = useAuth();
    const [servers, setServers] = useState<Record<string, Server>>({});
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login?redirect=/dashboard');
        }
    }, [isAuthenticated, isLoading, router]);

    useEffect(() => {
        if (isAuthenticated) {
            fetchServers();
        }
    }, [isAuthenticated]);

    const fetchServers = async () => {
        try {
            const response = await apiClient.getUserServers();
            if (response.success && response.data) {
                setServers(response.data.servers);
            }
        } catch (error) {
            console.error('Failed to fetch servers:', error);
        }
    };

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    const handleCreateServer = () => {
        setIsCreateModalOpen(true);
    };

    const handleServerDeploy = async (config: any) => {
        try {
            const serverData = {
                name: 'My Minecraft Server',
                version: '1.20.4',
                type: 'paper',
                config,
            };

            const result = await apiClient.createServer(serverData);

            if (result.success) {
                setIsCreateModalOpen(false);
                fetchServers(); // Refresh server list
            } else {
                throw new Error(result.message || 'Deployment failed');
            }
        } catch (error) {
            console.error('Deployment error:', error);
            alert('Deployment failed: ' + (error as Error).message);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-dark-950 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-gray-400">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return null; // Will redirect to login
    }

    return (
        <div className="min-h-screen bg-dark-950">
            {/* Navigation */}
            <nav className="bg-dark-900/50 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                                <span className="text-xl">🤖</span>
                            </div>
                            <span className="text-xl font-bold text-white">Nova Nodes</span>
                        </Link>

                        <div className="flex items-center gap-6">
                            <nav className="hidden md:flex items-center gap-6">
                                <Link href="/dashboard" className="text-primary-400 font-medium">
                                    Dashboard
                                </Link>
                                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                                    Home
                                </Link>
                            </nav>

                            <div className="flex items-center gap-4">
                                <span className="text-gray-300">Welcome, {user?.fullName || user?.email}</span>
                                <Button variant="secondary" size="sm" onClick={handleLogout}>
                                    <i className="fas fa-sign-out-alt" />
                                    Logout
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Dashboard Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                    <p className="text-gray-400">Manage your servers and account settings</p>
                </div>

                {/* Stats Grid */}
                <StatsGrid servers={servers} />

                {/* Main Content */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Server List */}
                    <div className="xl:col-span-2">
                        <ServerList onCreateServer={handleCreateServer} />
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Account Info */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Account</h3>
                            <div className="space-y-3">
                                <div>
                                    <p className="text-sm text-gray-400">Email</p>
                                    <p className="text-white">{user?.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Name</p>
                                    <p className="text-white">{user?.fullName}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Plan</p>
                                    <p className="text-white">Free Tier</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Servers</p>
                                    <p className="text-white">{Object.keys(servers).length} / 5</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <QuickActions onCreateServer={handleCreateServer} />
                    </div>
                </div>
            </div>

            {/* Create Server Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Deploy New Server"
                size="xl"
            >
                <ServerConfigurator onDeploy={handleServerDeploy} />
            </Modal>
        </div>
    );
};

export default DashboardPage;