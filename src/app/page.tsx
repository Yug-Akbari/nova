'use client';

import React, { useState } from 'react';
import Link from 'next/link';
// RoboticHero and demo components removed (reverted to original)
import Button from '@/components/ui/Button';
import PageWrapper from '@/components/ui/PageWrapper';
import WorldMap from '@/components/map/RealWorldMap';

export default function HomePage() {
    const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
    const [selectedNodeId, setSelectedNodeId] = useState<string>('1'); // Default to Node 1

    const gameServices = [
        {
            name: 'Minecraft',
            icon: 'fas fa-cube',
            description: 'High Performance & Best Ping Hosting.',
            price: '₹299/month',
            href: '/minecraft',
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            name: 'GTA V',
            icon: 'fas fa-car',
            description: 'High-performance hosting built for gamers.',
            price: 'Soon',
            href: '/gta5',
            gradient: 'from-yellow-500 to-orange-500'
        },
        {
            name: 'Arma 3',
            icon: 'fas fa-crosshairs',
            description: 'High-performance hosting built for gamers.',
            price: 'Soon',
            href: '/arma3',
            gradient: 'from-red-500 to-pink-500'
        }
    ];

    const popularServices = [
        {
            title: 'Game Servers',
            icon: 'fas fa-gamepad',
            image: '/images/game-servers.jpg',
            href: '/minecraft'
        },
        {
            title: 'Bot Hosting',
            icon: 'fas fa-robot',
            image: '/images/vr-servers.jpg',
            href: '/bot'
        },
        {
            title: 'VPS Servers',
            icon: 'fas fa-server',
            image: '/images/bare-metal.jpg',
            href: '/vps'
        },
        {
            title: 'Web Hosting',
            icon: 'fas fa-globe',
            image: '/images/web-hosting.jpg',
            href: '/web'
        }
    ];

    const nextService = () => {
        setCurrentServiceIndex((prev) => (prev + 1) % gameServices.length);
    };

    const prevService = () => {
        setCurrentServiceIndex((prev) => (prev - 1 + gameServices.length) % gameServices.length);
    };

    return (
        <PageWrapper currentPage="home">
            {/* Hero Section - GBNODES Style */}
            <section id="home" className="pt-16 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 relative overflow-hidden z-10">
                {/* Gaming Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
                    style={{
                        backgroundImage: "url('/assets/home-header.jpg')"
                    }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900/95" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                        {/* Left Side */}
                        <div className="space-y-6 sm:space-y-8">
                            {/* Trustpilot Rating */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400 text-lg sm:text-xl">★</span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <span className="text-white font-semibold text-sm sm:text-base">5.0</span>
                                    <span className="text-gray-400 text-sm sm:text-base">(6500+ Review)</span>
                                    <div className="bg-white/10 px-2 sm:px-3 py-1 rounded text-xs font-semibold text-white">
                                        Trustpilot
                                    </div>
                                </div>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                                Unleash the Power of{' '}
                                <span className="block mt-2">Reliable Game Hosting</span>
                                <span className="inline-block mt-3 bg-gradient-to-r from-purple-600 to-purple-500 px-3 sm:px-4 py-2 rounded-lg text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                                    with NOVANODES
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
                                Experience unparalleled performance, unbeatable pricing, and 24/7 support trusted by top youtubers, communities and businesses worldwide.
                            </p>

                            {/* CTA Text */}
                            <p className="text-lg sm:text-xl font-semibold text-white">
                                Deploy Your Game Server in 30 Seconds – Try for Free!
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                                <Link href="/minecraft" className="w-full sm:w-auto">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 border-0 w-full sm:w-auto"
                                    >
                                        <i className="fas fa-eye mr-2" />
                                        View Plans
                                    </Button>
                                </Link>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="bg-transparent border-2 border-white/30 hover:border-white/50 w-full sm:w-auto"
                                >
                                    <i className="fas fa-rocket mr-2" />
                                    Get Started
                                </Button>
                            </div>

                            {/* Popular Hosting Services */}
                            <div className="mt-8 sm:mt-12">
                                <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4">
                                    Our most popular hosting services
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                                    {popularServices.map((service, index) => (
                                        <Link
                                            key={index}
                                            href={service.href}
                                            className="group"
                                        >
                                            <div className="glass glass-hover rounded-lg sm:rounded-xl p-3 sm:p-4 text-center transition-all duration-300 hover:-translate-y-2">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-purple-400 rounded-lg flex items-center justify-center mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform">
                                                    <i className={`${service.icon} text-white text-lg sm:text-xl`} />
                                                </div>
                                                <h4 className="text-xs sm:text-sm font-semibold text-white">{service.title}</h4>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Service Carousel */}
                        <div className="lg:sticky lg:top-24 mt-8 lg:mt-0">
                            <div className="glass rounded-xl sm:rounded-2xl p-4 sm:p-6 relative">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-4 sm:mb-6">
                                    <div>
                                        <h3 className="text-base sm:text-lg font-semibold text-white mb-1">Our Service</h3>
                                        <p className="text-xs sm:text-sm text-gray-400">#1 | Gaming Hosting</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={prevService}
                                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors touch-manipulation"
                                        >
                                            <i className="fas fa-chevron-left text-white text-xs" />
                                        </button>
                                        <button
                                            onClick={nextService}
                                            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors touch-manipulation"
                                        >
                                            <i className="fas fa-chevron-right text-white text-xs" />
                                        </button>
                                    </div>
                                </div>

                                {/* Service Display */}
                                <div className="space-y-3 sm:space-y-4">
                                    {gameServices.map((service, index) => (
                                        <Link
                                            key={index}
                                            href={service.href}
                                            className={`block glass glass-hover rounded-lg sm:rounded-xl p-3 sm:p-4 transition-all duration-300 touch-manipulation ${index === currentServiceIndex
                                                ? 'ring-2 ring-purple-500 scale-105'
                                                : 'opacity-60 hover:opacity-100'
                                                }`}
                                            onClick={(e) => {
                                                if (index !== currentServiceIndex) {
                                                    e.preventDefault();
                                                    setCurrentServiceIndex(index);
                                                }
                                            }}
                                        >
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                                    <i className={`${service.icon} text-white text-lg sm:text-2xl`} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="text-base sm:text-lg font-semibold text-white mb-1 truncate">{service.name}</h4>
                                                    <p className="text-xs sm:text-sm text-gray-400 mb-2 line-clamp-2">{service.description}</p>
                                                    <div className="text-purple-400 font-bold text-sm sm:text-base">Starting at {service.price}</div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hosting Services Section */}
            <section id="services" className="relative py-12 sm:py-16 px-4 sm:px-6 scroll-mt-20 z-10" data-scroll-animate>
                {/* Section Background Overlay */}
                <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-500/30 rounded-full px-3 sm:px-4 py-2 mb-4 sm:mb-6 backdrop-blur-sm">
                            <i className="fas fa-server text-primary-400 text-sm" />
                            <span className="text-primary-400 font-medium text-sm sm:text-base">Hosting Solutions</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 font-display relative z-10 drop-shadow-lg">
                            Choose Your <span className="gradient-text">Hosting Type</span>
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto relative z-10 drop-shadow-md">
                            From gaming servers to enterprise applications, we provide specialized hosting solutions for every need
                        </p>
                    </div>

                    {/* Hosting Types Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
                        {[
                            {
                                icon: 'fas fa-gamepad',
                                title: 'Minecraft Servers',
                                description: 'Ultra-low latency hosting for Minecraft with DDoS protection and instant deployment',
                                features: ['Modpack Support', 'Auto Backups', 'Custom Plugins'],
                                price: 'From ₹299/mo',
                                href: '/minecraft',
                                gradient: 'from-green-500 to-emerald-500',
                                bgImage: 'https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                                popular: true
                            },
                            {
                                icon: 'fas fa-robot',
                                title: 'Discord Bots',
                                description: '24/7 uptime for your Discord bots with scalable resources and real-time monitoring',
                                features: ['Auto-scaling', 'Dashboard', 'API Access'],
                                price: 'From ₹149/mo',
                                href: '/bot',
                                gradient: 'from-purple-500 to-indigo-500',
                                bgImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-server',
                                title: 'Dedicated Nodes',
                                description: 'High-performance dedicated servers with full root access and custom configurations',
                                features: ['Full Control', 'SSD Storage', 'DDoS Shield'],
                                price: 'From ₹599/mo',
                                href: '/vps',
                                gradient: 'from-blue-500 to-cyan-500',
                                bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-network-wired',
                                title: 'Game Networks',
                                description: 'Multi-server networks with cross-server communication and centralized management',
                                features: ['Load Balancing', 'Proxy Support', 'Global CDN'],
                                price: 'From ₹799/mo',
                                href: '/web',
                                gradient: 'from-orange-500 to-red-500',
                                bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            }
                        ].map((service, index) => (
                            <div
                                key={index}
                                className="relative group overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:-translate-y-2"
                            >
                                {service.popular && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
                                        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                            MOST POPULAR
                                        </div>
                                    </div>
                                )}

                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-80 transition-opacity duration-300"
                                    style={{ backgroundImage: `url('${service.bgImage}')` }}
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900/90" />

                                {/* Content */}
                                <div className="relative z-10 p-6 h-full flex flex-col">
                                    {/* Icon */}
                                    <div className={`w-14 h-14 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <i className={`${service.icon} text-white text-xl`} />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-bold text-white mb-3 font-display">{service.title}</h3>

                                    {/* Description */}
                                    <p className="text-gray-300 text-sm mb-4 leading-relaxed flex-grow">{service.description}</p>

                                    {/* Features */}
                                    <div className="space-y-2 mb-6">
                                        {service.features.map((feature, fIndex) => (
                                            <div key={fIndex} className="flex items-center gap-2 text-sm text-gray-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-secondary-400" />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Learn More Button */}
                                    <Link href={service.href} className="mt-auto">
                                        <div className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-gradient-to-r from-slate-700/50 to-slate-600/50 hover:from-slate-600/50 hover:to-slate-500/50 rounded-lg transition-all duration-300 text-white font-medium group/btn">
                                            <span>Learn More</span>
                                            <i className="fas fa-arrow-right text-sm group-hover/btn:translate-x-1 transition-transform" />
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: 'fas fa-shield-alt',
                                title: 'DDoS Protection',
                                description: 'Enterprise-grade security shields your servers from attacks',
                                gradient: 'from-purple-500 to-indigo-500',
                                bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-bolt',
                                title: 'Instant Deploy',
                                description: 'Launch your server in under 60 seconds with one click',
                                gradient: 'from-blue-500 to-cyan-500',
                                bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-globe',
                                title: 'Global Network',
                                description: '50+ data centers worldwide for minimal latency',
                                gradient: 'from-pink-500 to-purple-500',
                                bgImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-lock',
                                title: 'Secure by Default',
                                description: 'Military-grade encryption and isolated environments',
                                gradient: 'from-cyan-500 to-blue-500',
                                bgImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-clock',
                                title: '99.99% Uptime',
                                description: 'Guaranteed uptime with redundant infrastructure',
                                gradient: 'from-purple-500 to-pink-500',
                                bgImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-brain',
                                title: 'AI-Powered',
                                description: 'Powered by cutting-edge AI and neural networks',
                                gradient: 'from-blue-500 to-indigo-500',
                                bgImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-hdd',
                                title: 'NVMe Storage',
                                description: 'Lightning-fast NVMe SSDs for zero load times',
                                gradient: 'from-purple-500 to-indigo-500',
                                bgImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            },
                            {
                                icon: 'fas fa-users',
                                title: '24/7 Support',
                                description: 'Expert team ready to help anytime, anywhere',
                                gradient: 'from-blue-500 to-cyan-500',
                                bgImage: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                            }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="relative group overflow-hidden rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:-translate-y-2"
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-80 transition-opacity duration-300"
                                    style={{ backgroundImage: `url('${feature.bgImage}')` }}
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-slate-900/90" />

                                {/* Content */}
                                <div className="relative z-10 p-6 h-full flex flex-col">
                                    {/* Icon */}
                                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                        <i className={`${feature.icon} text-white text-lg`} />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-bold text-white mb-3 font-display">{feature.title}</h3>

                                    {/* Description */}
                                    <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Network Status Section */}
            <section id="network" className="relative py-20 scroll-mt-20 z-10" data-scroll-animate>
                {/* Section Background Overlay */}
                <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
                            <i className="fas fa-satellite-dish text-cyan-400" />
                            <span className="text-cyan-400 font-medium font-mono">GLOBAL INFRASTRUCTURE</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display relative z-10 drop-shadow-lg">
                            Real-Time Server Monitoring
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto relative z-10 drop-shadow-md">
                            Our enterprise-grade infrastructure spans multiple continents with real-time monitoring and automated failover systems.
                        </p>
                    </div>

                    {/* Futuristic World Map Component */}
                    <WorldMap
                        className="mb-8"
                        selectedNodeId={selectedNodeId}
                        onNodeSelect={(nodeId) => {
                            console.log('Selected node:', nodeId);
                            setSelectedNodeId(nodeId);
                        }}
                    />

                    {/* Infrastructure Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
                        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-server text-white text-xl" />
                            </div>
                            <div className="text-2xl font-bold text-cyan-400 mb-1 font-mono">2</div>
                            <div className="text-gray-400 text-sm font-mono">GLOBAL NODES</div>
                        </div>

                        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-tachometer-alt text-white text-xl" />
                            </div>
                            <div className="text-2xl font-bold text-green-400 mb-1 font-mono">10ms</div>
                            <div className="text-gray-400 text-sm font-mono">AVG LATENCY</div>
                        </div>

                        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-shield-alt text-white text-xl" />
                            </div>
                            <div className="text-2xl font-bold text-purple-400 mb-1 font-mono">99.99%</div>
                            <div className="text-gray-400 text-sm font-mono">UPTIME SLA</div>
                        </div>

                        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6 text-center">
                            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-users text-white text-xl" />
                            </div>
                            <div className="text-2xl font-bold text-orange-400 mb-1 font-mono">4.7K+</div>
                            <div className="text-gray-400 text-sm font-mono">ACTIVE USERS</div>
                        </div>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center gap-8 bg-slate-800/30 backdrop-blur-sm border border-cyan-500/10 rounded-2xl px-8 py-4">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-sm text-gray-300 font-mono">All systems operational</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-lock text-cyan-400" />
                                <span className="text-sm text-gray-300 font-mono">Enterprise security</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-clock text-cyan-400" />
                                <span className="text-sm text-gray-300 font-mono">24/7 monitoring</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
}