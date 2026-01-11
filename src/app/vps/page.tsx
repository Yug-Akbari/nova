'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import PageWrapper from '@/components/ui/PageWrapper';

const VPSPage = () => {
    const handlePurchase = () => {
        window.open('https://discord.gg/dsZy7CHM5p', '_blank');
    };
    const features = [
        {
            icon: 'fas fa-server',
            title: 'Full Root Access',
            description: 'Complete control over your virtual private server with root SSH access',
            bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-hdd',
            title: 'NVMe SSD Storage',
            description: 'Lightning-fast NVMe SSD storage for maximum performance',
            bgImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-shield-alt',
            title: 'DDoS Protection',
            description: 'Enterprise-grade DDoS protection included with all VPS plans',
            bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-sync-alt',
            title: 'Auto Backups',
            description: 'Automated daily backups with instant restore capabilities',
            bgImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-desktop',
            title: 'Multiple OS Options',
            description: 'Choose from Ubuntu, CentOS, Debian, Windows Server, and more',
            bgImage: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Scalable Resources',
            description: 'Easily upgrade CPU, RAM, and storage as your needs grow',
            bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    const operatingSystems = [
        {
            name: 'Ubuntu',
            icon: 'fab fa-ubuntu',
            versions: ['22.04 LTS', '20.04 LTS', '18.04 LTS'],
            description: 'Most popular Linux distribution for servers',
            gradient: 'from-orange-500 to-red-500'
        },
        {
            name: 'CentOS',
            icon: 'fab fa-centos',
            versions: ['Stream 9', '8', '7'],
            description: 'Enterprise-class Linux distribution',
            gradient: 'from-purple-500 to-indigo-500'
        },
        {
            name: 'Debian',
            icon: 'fab fa-debian',
            versions: ['11 (Bullseye)', '10 (Buster)'],
            description: 'Stable and reliable Linux distribution',
            gradient: 'from-red-500 to-pink-500'
        },
        {
            name: 'Windows Server',
            icon: 'fab fa-windows',
            versions: ['2022', '2019', '2016'],
            description: 'Microsoft Windows Server editions',
            gradient: 'from-blue-500 to-cyan-500'
        }
    ];

    const useCases = [
        {
            icon: 'fas fa-globe',
            title: 'Web Applications',
            description: 'Host websites, APIs, and web applications with full control',
            examples: ['WordPress Sites', 'E-commerce Stores', 'REST APIs', 'Web Portals']
        },
        {
            icon: 'fas fa-database',
            title: 'Database Servers',
            description: 'Run MySQL, PostgreSQL, MongoDB, and other database systems',
            examples: ['MySQL Clusters', 'PostgreSQL', 'MongoDB', 'Redis Cache']
        },
        {
            icon: 'fas fa-code',
            title: 'Development Environment',
            description: 'Create isolated development and testing environments',
            examples: ['CI/CD Pipelines', 'Testing Servers', 'Staging Environment', 'Git Repositories']
        },
        {
            icon: 'fas fa-gamepad',
            title: 'Game Servers',
            description: 'Host multiplayer game servers with dedicated resources',
            examples: ['CS:GO Servers', 'Rust Servers', 'ARK Servers', 'Custom Games']
        }
    ];

    const plans = [
        {
            name: 'VPS Starter',
            price: '₹599',
            period: '/month',
            cpu: '2 vCPU',
            ram: '4 GB RAM',
            storage: '50 GB NVMe',
            bandwidth: '2 TB Transfer',
            popular: false,
            bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'VPS Pro',
            price: '₹1,199',
            period: '/month',
            cpu: '4 vCPU',
            ram: '8 GB RAM',
            storage: '100 GB NVMe',
            bandwidth: '4 TB Transfer',
            popular: true,
            bgImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'VPS Enterprise',
            price: '₹2,399',
            period: '/month',
            cpu: '8 vCPU',
            ram: '16 GB RAM',
            storage: '200 GB NVMe',
            bandwidth: '8 TB Transfer',
            popular: false,
            bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    return (
        <PageWrapper currentPage="vps">
            {/* Hero Section - Server Room Background Style */}
            <section className="relative py-20 overflow-hidden">
                {/* VPS Server Background Image */}
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
                    style={{
                        backgroundImage: "url('/assets/vps-header.jpg')"
                    }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/85 via-slate-900/70 to-slate-900/90" />
                
                {/* Blurred Server Room Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-blue-900/20">
                    <div className="absolute inset-0 opacity-30">
                        {/* Server Rack Pattern */}
                        <div className="absolute inset-0" style={{
                            backgroundImage: `
                                repeating-linear-gradient(90deg, 
                                    transparent 0px, 
                                    rgba(59, 130, 246, 0.1) 1px, 
                                    transparent 2px, 
                                    transparent 40px
                                ),
                                repeating-linear-gradient(0deg, 
                                    transparent 0px, 
                                    rgba(147, 51, 234, 0.1) 1px, 
                                    transparent 2px, 
                                    transparent 60px
                                )
                            `,
                            backgroundSize: '200px 200px'
                        }} />
                        {/* Glowing Server Lights */}
                        {[...Array(12)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-2 h-2 rounded-full animate-pulse"
                                style={{
                                    backgroundColor: i % 2 === 0 ? 'rgba(59, 130, 246, 0.6)' : 'rgba(147, 51, 234, 0.6)',
                                    left: `${10 + (i % 4) * 25}%`,
                                    top: `${15 + Math.floor(i / 4) * 30}%`,
                                    animationDelay: `${i * 0.3}s`,
                                    boxShadow: `0 0 20px ${i % 2 === 0 ? 'rgba(59, 130, 246, 0.8)' : 'rgba(147, 51, 234, 0.8)'}`
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 font-display leading-tight">
                            <span className="inline-block bg-blue-600/30 px-3 py-1 rounded-md mb-2">Unleash</span>{' '}
                            Limitless Possibilities with Flexible and Scalable Hosting Solutions Built for Your Success
                        </h1>

                        {/* Descriptive Text */}
                        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
                            Discover the ideal combination of performance, versatility, and cost-effectiveness. Select a VPS plan tailored to grow and adapt alongside your requirements.
                        </p>

                        {/* CTA Button */}
                        <div className="flex justify-center">
                            <Button 
                                variant="primary" 
                                size="lg"
                                onClick={handlePurchase}
                                className="bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 hover:from-purple-500 hover:via-purple-400 hover:to-purple-500 border-0 text-lg px-8 py-4"
                            >
                                <i className="fas fa-rocket mr-2" />
                                Get Started Today
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section - Right after Hero */}
            <section id="pricing" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-tags text-blue-400" />
                            <span className="text-blue-400 font-medium">Pricing Plans</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Choose Your VPS Plan
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Scalable plans designed to grow with your business
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative overflow-hidden glass glass-hover rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 ${
                                    plan.popular ? 'border-blue-400/50' : ''
                                }`}
                            >
                                {/* Background Image */}
                                <div 
                                    className="absolute inset-0 bg-cover bg-center opacity-70"
                                    style={{ backgroundImage: `url('${plan.bgImage}')` }}
                                />
                                
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900/95" />
                                
                                {/* Content */}
                                <div className="relative z-10">
                                    {plan.popular && (
                                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                MOST POPULAR
                                            </div>
                                        </div>
                                    )}
                                    
                                    <h3 className="text-2xl font-bold text-white mb-4 font-display drop-shadow-lg">{plan.name}</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold text-blue-400 drop-shadow-lg">{plan.price}</span>
                                        <span className="text-gray-300 drop-shadow-md">{plan.period}</span>
                                    </div>
                                    
                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                            <i className="fas fa-microchip text-blue-400 text-sm" />
                                            <span>{plan.cpu}</span>
                                        </div>
                                        <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                            <i className="fas fa-memory text-blue-400 text-sm" />
                                            <span>{plan.ram}</span>
                                        </div>
                                        <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                            <i className="fas fa-hdd text-blue-400 text-sm" />
                                            <span>{plan.storage}</span>
                                        </div>
                                        <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                            <i className="fas fa-exchange-alt text-blue-400 text-sm" />
                                            <span>{plan.bandwidth}</span>
                                        </div>
                                    </div>
                                    
                                    <Button 
                                        variant={plan.popular ? "primary" : "secondary"} 
                                        size="lg" 
                                        className="w-full"
                                        onClick={handlePurchase}
                                    >
                                        <i className="fas fa-rocket" />
                                        Deploy Now
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-star text-blue-400" />
                            <span className="text-blue-400 font-medium">Premium Features</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Enterprise-Grade VPS Features
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Everything you need for high-performance applications and websites
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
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
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <i className={`${feature.icon} text-white text-xl`} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-3 font-display">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Operating Systems Section */}
            <section id="operating-systems" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-desktop text-blue-400" />
                            <span className="text-blue-400 font-medium">Operating Systems</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Choose Your Operating System
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Pre-configured OS templates for instant deployment
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {operatingSystems.map((os, index) => (
                            <div
                                key={index}
                                className="glass glass-hover rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 group"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-r ${os.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${os.icon} text-white text-2xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3 font-display">
                                    {os.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {os.description}
                                </p>
                                <div className="space-y-1">
                                    {os.versions.map((version, vIndex) => (
                                        <div
                                            key={vIndex}
                                            className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-full"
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

            {/* Use Cases Section */}
            <section id="use-cases" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-briefcase text-blue-400" />
                            <span className="text-blue-400 font-medium">Use Cases</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Perfect for Any Use Case
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            From simple websites to complex applications, our VPS can handle it all
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {useCases.map((useCase, index) => (
                            <div
                                key={index}
                                className="glass glass-hover rounded-xl p-6 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
                                    <i className={`${useCase.icon} text-white text-xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3 font-display">
                                    {useCase.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {useCase.description}
                                </p>
                                <div className="space-y-1">
                                    {useCase.examples.map((example, eIndex) => (
                                        <div key={eIndex} className="flex items-center gap-2 text-xs text-gray-300">
                                            <i className="fas fa-check text-blue-400" />
                                            <span>{example}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="cta" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass glass-hover rounded-2xl p-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                            <i className="fas fa-server text-white text-2xl" />
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-6 font-display">
                            Ready to Deploy Your VPS?
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Get started with our high-performance VPS hosting in minutes
                        </p>
                        <Button 
                            variant="primary" 
                            size="lg" 
                            onClick={handlePurchase}
                            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400"
                        >
                            <i className="fas fa-rocket" />
                            Deploy VPS Now
                        </Button>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default VPSPage;