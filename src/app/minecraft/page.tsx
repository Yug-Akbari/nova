'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ServerConfig } from '@/types';
import ServerConfigurator from '@/components/configurator/ServerConfigurator';

const MinecraftPage = () => {
    const [showConfigurator, setShowConfigurator] = useState(false);

    const handleDeploy = (config: ServerConfig) => {
        console.log('Deploying server with config:', config);
        // Handle server deployment
    };

    const features = [
        {
            icon: 'fas fa-rocket',
            title: 'Instant Setup',
            description: 'Get your Minecraft server running in under 60 seconds with our automated deployment system.'
        },
        {
            icon: 'fas fa-shield-alt',
            title: 'DDoS Protection',
            description: 'Enterprise-grade DDoS protection keeps your server online 24/7, even during attacks.'
        },
        {
            icon: 'fas fa-cogs',
            title: 'Full Control Panel',
            description: 'Manage your server with our intuitive Pterodactyl-based control panel. File manager, console access, and more.'
        },
        {
            icon: 'fas fa-download',
            title: 'One-Click Modpacks',
            description: 'Install popular modpacks like FTB, Tekkit, and custom modpacks with a single click.'
        },
        {
            icon: 'fas fa-database',
            title: 'Automatic Backups',
            description: 'Daily automated backups ensure your world is never lost. Restore any backup instantly.'
        },
        {
            icon: 'fas fa-users',
            title: 'Multi-Player Support',
            description: 'Scale from 20 to 500+ players with our high-performance infrastructure.'
        }
    ];

    const serverTypes = [
        {
            name: 'Vanilla Minecraft',
            description: 'Pure Minecraft experience with no modifications',
            icon: 'fas fa-cube',
            versions: ['1.20.4', '1.19.4', '1.18.2', '1.17.1']
        },
        {
            name: 'Bukkit/Spigot',
            description: 'Plugin support for enhanced gameplay',
            icon: 'fas fa-plug',
            versions: ['Spigot 1.20.4', 'Paper 1.20.4', 'Bukkit 1.19.4']
        },
        {
            name: 'Forge Modded',
            description: 'Support for Forge mods and modpacks',
            icon: 'fas fa-hammer',
            versions: ['Forge 1.20.1', 'Forge 1.19.2', 'Forge 1.18.2']
        },
        {
            name: 'Fabric Modded',
            description: 'Lightweight modding platform',
            icon: 'fas fa-feather-alt',
            versions: ['Fabric 1.20.4', 'Fabric 1.19.4', 'Fabric 1.18.2']
        }
    ];

    const popularModpacks = [
        {
            name: 'All The Mods 9',
            players: '2.5M+',
            description: 'Kitchen sink modpack with 400+ mods',
            image: '/images/modpacks/atm9.jpg'
        },
        {
            name: 'FTB Skies',
            players: '1.8M+',
            description: 'Skyblock adventure with tech and magic',
            image: '/images/modpacks/ftb-skies.jpg'
        },
        {
            name: 'Create: Above and Beyond',
            players: '1.2M+',
            description: 'Engineering-focused progression pack',
            image: '/images/modpacks/create.jpg'
        },
        {
            name: 'Enigmatica 9',
            players: '900K+',
            description: 'Expert mode with guided quests',
            image: '/images/modpacks/enigmatica.jpg'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950">
            {/* Navigation */}
            <nav className="bg-black/20 backdrop-blur-sm border-b border-white/10 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                                <i className="fas fa-cube text-white text-sm" />
                            </div>
                            <span className="text-xl font-bold text-white">Nova Nodes</span>
                        </Link>

                        <div className="flex items-center gap-6">
                            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                                Home
                            </Link>
                            <Link href="#features" className="text-gray-300 hover:text-white transition-colors">
                                Features
                            </Link>
                            <Link href="#pricing" className="text-gray-300 hover:text-white transition-colors">
                                Pricing
                            </Link>
                            <button
                                onClick={() => setShowConfigurator(true)}
                                className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-2 rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                            Premium <span className="gradient-text">Minecraft</span> Hosting
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Experience lag-free Minecraft hosting with enterprise-grade infrastructure.
                            Deploy your server in seconds with our advanced robot-powered configurator.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => setShowConfigurator(true)}
                                className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all transform hover:scale-105"
                            >
                                <i className="fas fa-rocket mr-2" />
                                Start Your Server
                            </button>
                            <Link
                                href="#features"
                                className="border border-white/20 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-primary-400">99.99%</div>
                                <div className="text-gray-400">Uptime SLA</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-secondary-400">50K+</div>
                                <div className="text-gray-400">Active Servers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-accent-400">24/7</div>
                                <div className="text-gray-400">Expert Support</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-primary-400">60s</div>
                                <div className="text-gray-400">Setup Time</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-black/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Why Choose Nova Nodes?
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Built for gamers, by gamers. Our infrastructure is optimized specifically for Minecraft hosting.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="glass rounded-xl p-6 hover:glass-hover transition-all group"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <i className={`${feature.icon} text-white text-xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-300">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Server Types Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Supported Server Types
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            From vanilla to heavily modded, we support all popular Minecraft server types.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {serverTypes.map((type, index) => (
                            <div
                                key={index}
                                className="glass rounded-xl p-6 text-center hover:glass-hover transition-all group"
                            >
                                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    <i className={`${type.icon} text-white text-2xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {type.name}
                                </h3>
                                <p className="text-gray-300 mb-4">
                                    {type.description}
                                </p>
                                <div className="space-y-1">
                                    {type.versions.map((version, vIndex) => (
                                        <div
                                            key={vIndex}
                                            className="text-sm text-primary-400 bg-primary-500/10 rounded-full px-3 py-1"
                                        >
                                            {version}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Modpacks Section */}
            <section className="py-20 bg-black/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Popular Modpacks
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Install the most popular modpacks with one click. No technical knowledge required.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {popularModpacks.map((modpack, index) => (
                            <div
                                key={index}
                                className="glass rounded-xl overflow-hidden hover:glass-hover transition-all group"
                            >
                                <div className="h-32 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
                                    <i className="fas fa-cube text-4xl text-white/50" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-white mb-2">
                                        {modpack.name}
                                    </h3>
                                    <p className="text-sm text-gray-300 mb-3">
                                        {modpack.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-primary-400 font-semibold">
                                            {modpack.players} players
                                        </span>
                                        <button className="text-secondary-400 hover:text-secondary-300 transition-colors">
                                            <i className="fas fa-download" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass rounded-2xl p-12">
                        <h2 className="text-4xl font-bold text-white mb-6">
                            Ready to Start Your Minecraft Adventure?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8">
                            Join thousands of players who trust Nova Nodes for their Minecraft hosting needs.
                        </p>
                        <button
                            onClick={() => setShowConfigurator(true)}
                            className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-12 py-4 rounded-xl text-xl font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all transform hover:scale-105"
                        >
                            <i className="fas fa-rocket mr-3" />
                            Configure Your Server
                        </button>
                    </div>
                </div>
            </section>

            {/* Server Configurator Modal */}
            {showConfigurator && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-dark-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h2 className="text-2xl font-bold text-white">Configure Your Minecraft Server</h2>
                            <button
                                onClick={() => setShowConfigurator(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <i className="fas fa-times text-xl" />
                            </button>
                        </div>
                        <div className="p-6">
                            <ServerConfigurator onDeploy={handleDeploy} />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MinecraftPage;