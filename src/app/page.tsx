'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ServerConfig } from '@/types';
import { apiClient } from '@/utils/api';
import { useAuth } from '@/hooks/useAuth';
import ServerConfigurator from '@/components/configurator/ServerConfigurator';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function HomePage() {
    const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
    const [selectedConfig, setSelectedConfig] = useState<ServerConfig | null>(null);
    const [isDeploying, setIsDeploying] = useState(false);
    const { isAuthenticated, user, logout } = useAuth();

    const handleDeploy = (config: ServerConfig) => {
        setSelectedConfig(config);

        // Check if user is authenticated
        if (!isAuthenticated) {
            // Redirect to login
            window.location.href = '/login?redirect=' + encodeURIComponent(window.location.pathname);
            return;
        }

        setIsDeployModalOpen(true);
    };

    const handleConfirmDeploy = async () => {
        if (!selectedConfig) return;

        setIsDeploying(true);

        try {
            const serverData = {
                name: 'My Minecraft Server',
                version: '1.20.4',
                type: 'paper',
                config: selectedConfig,
            };

            const result = await apiClient.createServer(serverData);

            if (result.success) {
                // Show success and redirect to dashboard
                setIsDeployModalOpen(false);
                window.location.href = '/dashboard';
            } else {
                throw new Error(result.message || 'Deployment failed');
            }
        } catch (error) {
            console.error('Deployment error:', error);
            alert('Deployment failed: ' + (error as Error).message);
        } finally {
            setIsDeploying(false);
        }
    };

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="min-h-screen bg-dark-950">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-sm border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                                <span className="text-xl">🤖</span>
                            </div>
                            <span className="text-xl font-bold text-white">Nova Nodes</span>
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#home" className="text-gray-300 hover:text-white transition-colors">Home</a>
                            <Link href="/minecraft" className="text-gray-300 hover:text-white transition-colors">Minecraft</Link>
                            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>

                            {isAuthenticated ? (
                                <div className="flex items-center gap-4">
                                    <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                                        Dashboard
                                    </Link>
                                    <span className="text-gray-400">Hi, {user?.fullName?.split(' ')[0] || user?.email}</span>
                                    <Button variant="secondary" size="sm" onClick={handleLogout}>
                                        <i className="fas fa-sign-out-alt" />
                                        Logout
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-4">
                                    <Link href="/login">
                                        <Button variant="ghost" size="sm">
                                            <i className="fas fa-sign-in-alt" />
                                            Login
                                        </Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button variant="primary" size="sm">
                                            <i className="fas fa-user-plus" />
                                            Sign Up
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button className="md:hidden text-white">
                            <i className="fas fa-bars text-xl" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section id="home" className="pt-24 pb-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8">
                            <span className="text-lg">⚡</span>
                            <span className="text-primary-400 font-medium">Trusted by 50,000+ developers worldwide</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            Deploy High-Performance
                            <br />
                            <span className="gradient-text">Servers in Seconds</span>
                        </h1>

                        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
                            Minecraft, Web, and Bot Hosting — Automated, Scalable, Reliable.
                            <br />
                            Enterprise-grade infrastructure with 99.99% uptime guarantee.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                            <Button variant="primary" size="lg">
                                <i className="fas fa-rocket" />
                                Deploy Server
                            </Button>
                            <Button variant="secondary" size="lg">
                                <i className="fas fa-chart-bar" />
                                View Pricing
                            </Button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">99.99%</div>
                                <div className="text-gray-400">Uptime SLA</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">60s</div>
                                <div className="text-gray-400">Deploy Time</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                                <div className="text-gray-400">Support</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-white mb-2">50K+</div>
                                <div className="text-gray-400">Servers</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Minecraft Hosting Section */}
            <section id="minecraft" className="py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-primary-500 text-white rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-cube" />
                            <span className="font-semibold">Minecraft Hosting</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Deploy Your Minecraft Server in 60 Seconds
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Automated setup, enterprise infrastructure, and 24/7 monitoring included
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {[
                            {
                                icon: 'fas fa-bolt',
                                title: 'Instant Deployment',
                                description: 'Server ready in 60 seconds after payment confirmation with automated setup',
                            },
                            {
                                icon: 'fas fa-cogs',
                                title: 'All Versions Supported',
                                description: 'Paper, Spigot, Fabric, Forge, Vanilla - all versions with mod/plugin support',
                            },
                            {
                                icon: 'fas fa-shield-alt',
                                title: 'Enterprise DDoS Protection',
                                description: 'Multi-layer protection against attacks with 24/7 monitoring',
                            },
                            {
                                icon: 'fas fa-database',
                                title: 'Automatic Backups',
                                description: 'Daily automated backups with one-click restore functionality',
                            },
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="glass glass-hover rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <i className={`${feature.icon} text-white`} />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 text-sm">{feature.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Server Configurator */}
                    <ServerConfigurator onDeploy={handleDeploy} loading={isDeploying} />
                </div>
            </section>

            {/* Deploy Modal */}
            <Modal
                isOpen={isDeployModalOpen}
                onClose={() => setIsDeployModalOpen(false)}
                title="Deploy Minecraft Server"
                size="lg"
            >
                <div className="space-y-6">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="fas fa-rocket text-white text-xl" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">Ready to Deploy!</h3>
                        <p className="text-gray-400">
                            Your server will be ready in approximately 60 seconds with all your configurations.
                        </p>
                    </div>

                    {selectedConfig && (
                        <div className="bg-white/5 rounded-xl p-6">
                            <h4 className="text-lg font-semibold text-white mb-4">Server Configuration</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">RAM:</span>
                                    <span className="text-white">{selectedConfig.ram}GB</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">CPU:</span>
                                    <span className="text-white">{selectedConfig.cpu} Cores</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Storage:</span>
                                    <span className="text-white">{selectedConfig.storage}GB</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Players:</span>
                                    <span className="text-white">{selectedConfig.players} Max</span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex gap-4">
                        <Button
                            variant="secondary"
                            onClick={() => setIsDeployModalOpen(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleConfirmDeploy}
                            loading={isDeploying}
                            className="flex-1"
                        >
                            <i className="fas fa-rocket" />
                            Deploy Server
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}