'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import PageWrapper from '@/components/ui/PageWrapper';
import Modal from '@/components/ui/Modal';
import BotConfigurator from '@/components/configurator/BotConfigurator';
import { BotConfig } from '@/components/robot/BotRobot';
import { useAuth } from '@/hooks/useAuth';
import { useToastContext } from '@/contexts/ToastContext';
import { apiClient } from '@/utils/api';

const BotPage = () => {
    const { user, isAuthenticated } = useAuth();
    const { success: showSuccess, error: showError } = useToastContext();
    const [botPlans, setBotPlans] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState<any>(null);
    const [showBotTypeModal, setShowBotTypeModal] = useState(false);
    const [processingPayment, setProcessingPayment] = useState(false);

    // Load bot plans from API
    useEffect(() => {
        loadBotPlans();
    }, []);

    const loadBotPlans = async () => {
        try {
            // Try API first, fallback to direct file access
            let response;
            let data;

            try {
                response = await fetch('/api/bot-plans');
                data = await response.json();

                if (data.success) {
                    setBotPlans(Object.values(data.plans));
                    setLoading(false);
                    return;
                }
            } catch (apiError) {
                console.log('API not available, trying direct file access...');
            }

            // Fallback to direct file access
            response = await fetch('/plans.json');
            const allPlans = await response.json();

            // Filter bot plans
            const botPlansArray = Object.values(allPlans).filter((plan: any) => plan.type === 'bot');
            setBotPlans(botPlansArray);

        } catch (error) {
            console.error('Error loading bot plans:', error);
            showError('Failed to load bot plans');
        } finally {
            setLoading(false);
        }
    };

    const handlePlanSelect = (plan: any) => {
        if (!isAuthenticated) {
            showError('Please login to purchase a bot hosting plan');
            window.location.href = '/login';
            return;
        }

        // Debug: Check if we have a valid token
        const token = apiClient.getToken();
        console.log('🔑 Token check:', {
            hasToken: !!token,
            isAuthenticated: apiClient.isAuthenticated(),
            tokenPreview: token ? token.substring(0, 20) + '...' : 'none'
        });

        setSelectedPlan(plan);
        setShowBotTypeModal(true);
    };

    const handleBotTypeSelect = async (botType: 'nodejs' | 'python') => {
        if (!selectedPlan) return;

        setProcessingPayment(true);
        setShowBotTypeModal(false);

        try {
            // Use the API client which handles authentication properly
            const data = await apiClient.createOrder(
                selectedPlan.name,
                selectedPlan.price,
                'purchase',
                undefined,
                botType
            );

            if (data.success) {
                // Initialize Cashfree payment
                const cashfree = (window as any).Cashfree({
                    mode: 'sandbox' // Change to 'production' for live
                });

                const checkoutOptions = {
                    paymentSessionId: data.payment_session_id,
                    redirectTarget: '_self'
                };

                cashfree.checkout(checkoutOptions);
            } else {
                showError('Order creation failed: ' + data.error);
            }
        } catch (error) {
            console.error('Error creating order:', error);
            showError('Failed to create order. Please try again.');
        } finally {
            setProcessingPayment(false);
            setSelectedPlan(null);
        }
    };

    // Handle custom bot deployment from configurator
    const handleCustomBotDeploy = async (config: ServerConfig, botType: 'nodejs' | 'python') => {
        if (!isAuthenticated) {
            showError('Please login to deploy a bot');
            window.location.href = '/login';
            return;
        }

        try {
            // Calculate price based on configuration
            const basePrice = 150;
            const ramPrice = config.ram * 200;
            const cpuPrice = config.cpu * 2;
            const storagePrice = config.storage * 10;
            const botPrice = config.players * 50; // players field represents number of bots
            const totalPrice = Math.round(basePrice + ramPrice + cpuPrice + storagePrice + botPrice);

            // Create custom plan object for bot hosting
            const customPlan = {
                name: `custom-bot-${config.ram}gb-${config.cpu}cpu-${config.storage}gb-${config.players}bots`,
                displayName: `Custom Bot (${config.ram}GB RAM, ${config.cpu}% CPU)`,
                type: 'bot',
                price: totalPrice,
                resources: {
                    ram: { amount: config.ram },
                    cpu: { percentage: config.cpu },
                    storage: { amount: config.storage },
                    databases: 1,
                    backups: { retention: 3 }
                }
            };

            const data = await apiClient.createOrder(
                'custom-bot', // Use a generic custom plan ID
                totalPrice,
                'purchase',
                undefined,
                botType,
                undefined, // serverType (not needed for bots)
                undefined, // nodeId (not needed for bots)
                customPlan // Pass the custom plan object
            );

            if (data.success) {
                // Initialize Cashfree payment
                const cashfree = (window as any).Cashfree({
                    mode: 'sandbox' // Change to 'production' for live
                });

                const checkoutOptions = {
                    paymentSessionId: data.payment_session_id,
                    redirectTarget: '_self'
                };

                cashfree.checkout(checkoutOptions);
            } else {
                showError('Order creation failed: ' + data.error);
            }
        } catch (error) {
            console.error('Error creating custom bot order:', error);
            showError('Failed to create order. Please try again.');
        }
    };
    const features = [
        {
            icon: 'fab fa-discord',
            title: 'Discord Bot Hosting',
            description: 'Host your Discord bots with 24/7 uptime and automatic restarts',
            bgImage: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fab fa-telegram',
            title: 'Telegram Bot Support',
            description: 'Deploy Telegram bots with webhook support and fast response times',
            bgImage: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-sync-alt',
            title: 'Auto Restart',
            description: 'Automatic restart on crashes with intelligent error detection',
            bgImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Real-time Monitoring',
            description: 'Monitor your bot performance with detailed logs and analytics',
            bgImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-code',
            title: 'Multiple Languages',
            description: 'Support for Python, Node.js, Java, C#, and more programming languages',
            bgImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            icon: 'fas fa-database',
            title: 'Database Integration',
            description: 'Built-in support for MongoDB, MySQL, PostgreSQL, and Redis',
            bgImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    const botTypes = [
        {
            name: 'Discord Bots',
            icon: 'fab fa-discord',
            description: 'Music bots, moderation bots, game bots, and custom Discord applications',
            languages: ['Python', 'JavaScript', 'Java', 'C#'],
            gradient: 'from-indigo-500 to-purple-500'
        },
        {
            name: 'Telegram Bots',
            icon: 'fab fa-telegram',
            description: 'Chat bots, notification bots, and automated Telegram services',
            languages: ['Python', 'Node.js', 'PHP', 'Go'],
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            name: 'WhatsApp Bots',
            icon: 'fab fa-whatsapp',
            description: 'Business automation, customer service, and messaging bots',
            languages: ['Python', 'JavaScript', 'Java'],
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            name: 'Custom Automation',
            icon: 'fas fa-robot',
            title: 'Custom Scripts',
            description: 'Web scrapers, API integrations, scheduled tasks, and automation scripts',
            languages: ['Python', 'Node.js', 'Ruby', 'Go'],
            gradient: 'from-orange-500 to-red-500'
        }
    ];

    const plans = [
        {
            name: 'Bot Starter',
            price: '₹149',
            period: '/month',
            bots: '2 Bots',
            memory: '512 MB RAM',
            storage: '5 GB SSD',
            uptime: '99.5% SLA',
            popular: false,
            bgImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Bot Pro',
            price: '₹299',
            period: '/month',
            bots: '5 Bots',
            memory: '1 GB RAM',
            storage: '10 GB SSD',
            uptime: '99.9% SLA',
            popular: true,
            bgImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        },
        {
            name: 'Bot Enterprise',
            price: '₹599',
            period: '/month',
            bots: 'Unlimited Bots',
            memory: '2 GB RAM',
            storage: '25 GB SSD',
            uptime: '99.99% SLA',
            popular: false,
            bgImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        }
    ];

    const popularBots = [
        {
            name: 'Music Bot',
            description: 'High-quality music streaming for Discord servers',
            icon: 'fas fa-music',
            users: '50K+ servers',
            category: 'Discord'
        },
        {
            name: 'Moderation Bot',
            description: 'Advanced moderation tools and auto-moderation',
            icon: 'fas fa-shield-alt',
            users: '25K+ servers',
            category: 'Discord'
        },
        {
            name: 'News Bot',
            description: 'Automated news updates and RSS feeds',
            icon: 'fas fa-newspaper',
            users: '15K+ channels',
            category: 'Telegram'
        },
        {
            name: 'Trading Bot',
            description: 'Cryptocurrency trading and market alerts',
            icon: 'fas fa-chart-line',
            users: '10K+ users',
            category: 'Multi-platform'
        }
    ];

    return (
        <PageWrapper currentPage="bot">
            {/* Hero Section - Tech/Automation Background Style */}
            <section className="relative py-20 overflow-hidden">
                {/* Bot Hosting Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
                    style={{
                        backgroundImage: "url('/assets/bot-header.jpg')"
                    }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/85 via-slate-900/70 to-slate-900/90" />

                {/* Blurred Tech/Automation Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-red-900/20 to-orange-900/20">
                    <div className="absolute inset-0 opacity-30">
                        {/* Circuit Pattern */}
                        <div className="absolute inset-0" style={{
                            backgroundImage: `
                                linear-gradient(90deg, rgba(251, 146, 60, 0.1) 1px, transparent 1px),
                                linear-gradient(0deg, rgba(251, 146, 60, 0.1) 1px, transparent 1px),
                                linear-gradient(45deg, rgba(239, 68, 68, 0.05) 1px, transparent 1px)
                            `,
                            backgroundSize: '50px 50px, 50px 50px, 100px 100px'
                        }} />
                        {/* Glowing Automation Nodes */}
                        {[...Array(12)].map((_, i) => (
                            <div
                                key={i}
                                className="absolute w-2 h-2 rounded-full animate-pulse"
                                style={{
                                    backgroundColor: i % 2 === 0 ? 'rgba(251, 146, 60, 0.6)' : 'rgba(239, 68, 68, 0.6)',
                                    left: `${15 + (i % 4) * 25}%`,
                                    top: `${20 + Math.floor(i / 4) * 30}%`,
                                    animationDelay: `${i * 0.3}s`,
                                    boxShadow: `0 0 20px ${i % 2 === 0 ? 'rgba(251, 146, 60, 0.8)' : 'rgba(239, 68, 68, 0.8)'}`
                                }}
                            />
                        ))}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 font-display leading-tight">
                            <span className="inline-block bg-orange-600/30 px-3 py-1 rounded-md mb-2">Unleash</span>{' '}
                            Automation Power with Reliable Bot Hosting Solutions Engineered for 24/7 Performance
                        </h1>

                        {/* Descriptive Text */}
                        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-3xl mx-auto">
                            Discover seamless automation with intelligent bot hosting. Select a plan crafted to keep your bots running smoothly, with automatic restarts and real-time monitoring built-in.
                        </p>

                        {/* CTA Button */}
                        <div className="flex justify-center gap-4">
                            <Button
                                variant="primary"
                                size="lg"
                                className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 hover:from-orange-500 hover:via-orange-400 hover:to-orange-500 border-0 text-lg px-8 py-4"
                                onClick={() => {
                                    document.getElementById('configure')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                <i className="fas fa-cogs mr-2" />
                                Configure Bot Server
                            </Button>
                            <Button
                                variant="secondary"
                                size="lg"
                                className="text-lg px-8 py-4"
                                onClick={() => {
                                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                <i className="fas fa-rocket mr-2" />
                                View Plans
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section - Right after Hero */}
            <section id="pricing" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-tags text-orange-400" />
                            <span className="text-orange-400 font-medium">Pricing Plans</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Choose Your Bot Hosting Plan
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Professional bot hosting with Node.js and Python support
                        </p>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-400"></div>
                            <p className="text-gray-400 mt-4">Loading bot hosting plans...</p>
                        </div>
                    ) : botPlans.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {botPlans.map((plan, index) => {
                                const isPopular = plan.name === 'bot-micro';

                                // Assign background images based on plan type/index
                                const backgroundImages = [
                                    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // AI/Robotics
                                    'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Neural Networks
                                    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Security/Protection
                                    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'  // Network/Infrastructure
                                ];
                                const bgImage = backgroundImages[index % backgroundImages.length];

                                return (
                                    <div
                                        key={index}
                                        className={`relative overflow-hidden glass glass-hover rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 ${isPopular ? 'border-orange-400/50' : ''
                                            }`}
                                    >
                                        {/* Background Image */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center opacity-70"
                                            style={{ backgroundImage: `url('${bgImage}')` }}
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900/95" />

                                        {/* Content */}
                                        <div className="relative z-10">
                                            {isPopular && (
                                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                        MOST POPULAR
                                                    </div>
                                                </div>
                                            )}

                                            <h3 className="text-2xl font-bold text-white mb-4 font-display drop-shadow-lg">{plan.displayName}</h3>
                                            <div className="mb-6">
                                                <span className="text-4xl font-bold text-orange-400 drop-shadow-lg">₹{plan.price}</span>
                                                <span className="text-gray-300 drop-shadow-md">/month</span>
                                            </div>

                                            <div className="space-y-3 mb-8">
                                                <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                    <i className="fas fa-memory text-orange-400 text-sm" />
                                                    <span>{plan.resources.ram.amount}GB RAM</span>
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                    <i className="fas fa-microchip text-orange-400 text-sm" />
                                                    <span>{plan.resources.cpu.percentage}% CPU</span>
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                    <i className="fas fa-hdd text-orange-400 text-sm" />
                                                    <span>{plan.resources.storage.amount}GB Storage</span>
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                    <i className="fas fa-database text-orange-400 text-sm" />
                                                    <span>{plan.resources.databases} Database{plan.resources.databases > 1 ? 's' : ''}</span>
                                                </div>
                                                <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                    <i className="fas fa-shield-check text-orange-400 text-sm" />
                                                    <span>99.9% Uptime</span>
                                                </div>
                                            </div>

                                            {plan.features && (
                                                <div className="text-left mb-6">
                                                    <h4 className="text-sm font-semibold text-white mb-2 drop-shadow-md">Features:</h4>
                                                    <ul className="space-y-1">
                                                        {plan.features.slice(0, 3).map((feature: string, fIndex: number) => (
                                                            <li key={fIndex} className="flex items-center text-xs text-gray-300 drop-shadow-sm">
                                                                <i className="fas fa-check text-green-400 mr-2 text-xs" />
                                                                {feature}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            <Button
                                                variant={isPopular ? "primary" : "secondary"}
                                                size="lg"
                                                className="w-full"
                                                onClick={() => handlePlanSelect(plan)}
                                                disabled={processingPayment}
                                            >
                                                {processingPayment ? (
                                                    <>
                                                        <i className="fas fa-spinner fa-spin mr-2" />
                                                        Processing...
                                                    </>
                                                ) : (
                                                    <>
                                                        <i className="fas fa-rocket mr-2" />
                                                        Deploy Now
                                                    </>
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        // Fallback to static plans when API fails
                        <div className="grid md:grid-cols-3 gap-8">
                            {plans.map((plan, index) => (
                                <div
                                    key={index}
                                    className={`relative overflow-hidden glass glass-hover rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 ${plan.popular ? 'border-orange-400/50' : ''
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
                                                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                                    MOST POPULAR
                                                </div>
                                            </div>
                                        )}

                                        <h3 className="text-2xl font-bold text-white mb-4 font-display drop-shadow-lg">{plan.name}</h3>
                                        <div className="mb-6">
                                            <span className="text-4xl font-bold text-orange-400 drop-shadow-lg">{plan.price}</span>
                                            <span className="text-gray-300 drop-shadow-md">{plan.period}</span>
                                        </div>

                                        <div className="space-y-3 mb-8">
                                            <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                <i className="fas fa-robot text-orange-400 text-sm" />
                                                <span>{plan.bots}</span>
                                            </div>
                                            <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                <i className="fas fa-memory text-orange-400 text-sm" />
                                                <span>{plan.memory}</span>
                                            </div>
                                            <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                <i className="fas fa-hdd text-orange-400 text-sm" />
                                                <span>{plan.storage}</span>
                                            </div>
                                            <div className="flex items-center justify-center gap-2 text-gray-200 drop-shadow-md">
                                                <i className="fas fa-clock text-orange-400 text-sm" />
                                                <span>{plan.uptime}</span>
                                            </div>
                                        </div>

                                        <Button
                                            variant={plan.popular ? "primary" : "secondary"}
                                            size="lg"
                                            className="w-full"
                                            onClick={() => handlePlanSelect({ name: plan.name, price: parseInt(plan.price.replace('₹', '')) })}
                                        >
                                            <i className="fas fa-rocket" />
                                            Deploy Now
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Bot Server Configurator Section - Right after Pricing */}
            <section id="configure" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-cogs text-orange-400" />
                            <span className="text-orange-400 font-medium">Bot Configuration</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Configure Your Perfect Bot Server
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Watch our Bot Robot upgrade as you customize your bot specifications.
                            Real-time pricing and instant deployment for Node.js and Python bots.
                        </p>
                    </div>

                    {/* Bot Configurator */}
                    <BotConfigurator
                        onDeploy={handleCustomBotDeploy}
                        onConfigChange={(config) => {
                            // Optional: Handle config changes for real-time updates
                            console.log('Bot config updated:', config);
                        }}
                    />
                </div>
            </section>

            {/* Bot Types Section */}
            <section id="bot-types" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-cogs text-orange-400" />
                            <span className="text-orange-400 font-medium">Supported Bot Types</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Host Any Type of Bot
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            From Discord music bots to Telegram automation, we support all popular bot platforms
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        {botTypes.map((type, index) => (
                            <div
                                key={index}
                                className="glass glass-hover rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 group"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-r ${type.gradient} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${type.icon} text-white text-2xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3 font-display">
                                    {type.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {type.description}
                                </p>
                                <div className="flex flex-wrap gap-1 justify-center">
                                    {type.languages.map((lang, lIndex) => (
                                        <span
                                            key={lIndex}
                                            className="text-xs bg-white/10 text-gray-300 px-2 py-1 rounded-full"
                                        >
                                            {lang}
                                        </span>
                                    ))}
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
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-star text-orange-400" />
                            <span className="text-orange-400 font-medium">Premium Features</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Everything Your Bots Need
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Professional bot hosting features designed for reliability and performance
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
                                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

            {/* Popular Bots Section */}
            <section id="templates" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-code text-orange-400" />
                            <span className="text-orange-400 font-medium">Bot Templates</span>
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-4 font-display">
                            Popular Bot Templates
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Get started quickly with our pre-built bot templates
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {popularBots.map((bot, index) => (
                            <div
                                key={index}
                                className="glass glass-hover rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                                    <i className={`${bot.icon} text-white text-xl`} />
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2 font-display">
                                    {bot.name}
                                </h3>
                                <p className="text-gray-400 text-sm mb-3">
                                    {bot.description}
                                </p>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-orange-400 font-medium">{bot.users}</span>
                                    <span className="text-gray-500">{bot.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bot Type Selection Modal */}
            <Modal
                isOpen={showBotTypeModal}
                onClose={() => setShowBotTypeModal(false)}
                title="Choose Bot Type"
            >
                <div className="p-6">
                    <p className="text-gray-400 mb-6">Select the programming language for your bot:</p>

                    <div className="space-y-4">
                        <button
                            onClick={() => handleBotTypeSelect('nodejs')}
                            className="w-full p-4 border-2 border-gray-600 rounded-lg hover:border-green-500 hover:bg-green-500/10 transition-colors text-left"
                            disabled={processingPayment}
                        >
                            <div className="flex items-center">
                                <i className="fab fa-node-js text-3xl text-green-500 mr-4" />
                                <div>
                                    <h4 className="font-semibold text-white">Node.js</h4>
                                    <p className="text-sm text-gray-400">Perfect for Discord.js, Telegram bots, and web APIs</p>
                                </div>
                            </div>
                        </button>

                        <button
                            onClick={() => handleBotTypeSelect('python')}
                            className="w-full p-4 border-2 border-gray-600 rounded-lg hover:border-blue-500 hover:bg-blue-500/10 transition-colors text-left"
                            disabled={processingPayment}
                        >
                            <div className="flex items-center">
                                <i className="fab fa-python text-3xl text-blue-500 mr-4" />
                                <div>
                                    <h4 className="font-semibold text-white">Python</h4>
                                    <p className="text-sm text-gray-400">Great for discord.py, aiogram, and AI bots</p>
                                </div>
                            </div>
                        </button>
                    </div>

                    {processingPayment && (
                        <div className="mt-4 text-center">
                            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-orange-400"></div>
                            <p className="text-gray-400 mt-2">Creating order...</p>
                        </div>
                    )}
                </div>
            </Modal>

            {/* CTA Section */}
            <section id="cta" className="py-20 scroll-mt-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass glass-hover rounded-2xl p-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                            <i className="fas fa-robot text-white text-2xl" />
                        </div>
                        <h2 className="text-4xl font-bold text-white mb-6 font-display">
                            Ready to Deploy Your Bot?
                        </h2>
                        <p className="text-xl text-gray-400 mb-8">
                            Get your bot online in minutes with our easy deployment platform
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button
                                variant="primary"
                                size="lg"
                                className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400"
                            >
                                <i className="fas fa-rocket" />
                                Deploy Bot Now
                            </Button>
                            <Button variant="secondary" size="lg">
                                <i className="fab fa-github" />
                                View on GitHub
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default BotPage;