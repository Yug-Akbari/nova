'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/utils/api';
import { Server } from '@/types';
import Button from '@/components/ui/Button';
import ServerList from '@/components/dashboard/ServerList';
import SimpleUserInvoices from '@/components/dashboard/SimpleUserInvoices';
import PageWrapper from '@/components/ui/PageWrapper';
import { isAdminUser } from '@/utils/adminCheck';

interface SystemStatus {
    nodes: {
        [key: string]: {
            name: string;
            status: 'online' | 'warning' | 'offline';
            ping: number;
            processor: string;
        };
    };
}

const DashboardPage: React.FC = () => {
    const router = useRouter();
    const { user, isAuthenticated, isLoading, logout } = useAuth();
    const [servers, setServers] = useState<Record<string, Server>>({});
    const [systemStatus, setSystemStatus] = useState<SystemStatus | null>(null);
    const [currentTime, setCurrentTime] = useState<Date | null>(null);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login?redirect=/dashboard');
        }
    }, [isAuthenticated, isLoading, router]);

    useEffect(() => {
        if (isAuthenticated) {
            fetchServers();
            fetchSystemStatus();
        }
    }, [isAuthenticated]);

    useEffect(() => {
        // Initialize time on client side to prevent hydration mismatch
        setCurrentTime(new Date());
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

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

    const fetchSystemStatus = async () => {
        try {
            const response = await fetch('/api/status');
            const data = await response.json();
            if (data.success) {
                setSystemStatus(data);
            }
        } catch (error) {
            console.error('Failed to fetch system status:', error);
        }
    };

    const getGreeting = () => {
        if (!currentTime) return 'Welcome';
        const hour = currentTime.getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 17) return 'Good afternoon';
        return 'Good evening';
    };

    const serverList = Object.values(servers);
    const activeServers = serverList.filter(s => s.status === 'active').length;
    const totalPlayers = serverList.reduce((sum, server) => sum + (server.config?.players || 0), 0);
    const monthlyCost = serverList.reduce((sum, server) => {
        const baseCost = 299;
        const ramCost = Math.max(0, (server.config?.ram || 2) - 2) * 75;
        const cpuCost = Math.max(0, (server.config?.cpu || 2) - 2) * 50;
        const storageCost = Math.max(0, (server.config?.storage || 25) - 25) * 2;
        return sum + baseCost + ramCost + cpuCost + storageCost;
    }, 0);

    // Check if user is admin - using utility function
    const isUserAdmin = isAdminUser(user);

    const tabs = [
        { id: 'overview', name: 'Overview', icon: 'fas fa-chart-line' },
        { id: 'servers', name: 'Servers', icon: 'fas fa-server' },
        { id: 'analytics', name: 'Analytics', icon: 'fas fa-chart-bar' },
        { id: 'billing', name: 'Billing', icon: 'fas fa-credit-card' },
        { id: 'support', name: 'Support', icon: 'fas fa-life-ring' },
        { id: 'settings', name: 'Settings', icon: 'fas fa-cog' },
        ...(isUserAdmin ? [{ id: 'admin', name: 'Admin', icon: 'fas fa-user-shield' }] : []),
    ];

    if (isLoading) {
        return (
            <PageWrapper showNavigation={false}>
                <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                    <div className="text-center">
                        <div className="relative">
                            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-8 animate-pulse">
                                <i className="fas fa-rocket text-white text-2xl" />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 animate-pulse" />
                        </div>
                        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
                        <h3 className="text-xl font-semibold text-white mb-2">Loading Dashboard</h3>
                        <p className="text-gray-400">Preparing your mission control...</p>
                    </div>
                </div>
            </PageWrapper>
        );
    }

    if (!isAuthenticated) {
        return null;
    }

    return (
        <PageWrapper currentPage="dashboard">
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                {/* Modern Header */}
                <div className="relative border-b border-white/10 bg-white/5 backdrop-blur-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
                        <div className="flex flex-col gap-4 sm:gap-6">
                            {/* User Info */}
                            <div className="flex items-center gap-3 sm:gap-6">
                                <div className="relative">
                                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl font-bold">
                                        {user?.fullName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-6 sm:h-6 bg-green-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 truncate">
                                        {getGreeting()}, {user?.fullName?.split(' ')[0] || 'User'}!
                                    </h1>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                                        <span className="text-sm sm:text-base text-gray-400">Welcome to Nova Nodes</span>
                                        <span className="text-xs bg-white/10 px-2 py-1 rounded-full font-mono w-fit">
                                            {currentTime ? currentTime.toLocaleTimeString() : '--:--:--'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                                <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-lg px-3 py-2 w-fit">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    <span className="text-sm text-green-400 font-medium">All Systems Online</span>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Tabs */}
                        <div className="mt-6 sm:mt-8">
                            <div className="flex overflow-x-auto space-x-1 bg-white/5 rounded-xl p-1 backdrop-blur-sm border border-white/10 scrollbar-hide">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap min-w-fit ${activeTab === tab.id
                                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                                            : 'text-gray-400 hover:text-white hover:bg-white/10'
                                            }`}
                                    >
                                        <i className={tab.icon} />
                                        <span className="hidden xs:inline sm:inline">{tab.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Dashboard Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
                    {activeTab === 'overview' && (
                        <div className="space-y-6 sm:space-y-8">
                            {/* Key Metrics */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 group">
                                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <i className="fas fa-server text-white text-sm sm:text-base" />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl sm:text-2xl font-bold text-white">{activeServers}</div>
                                            <div className="text-xs text-gray-400">of {serverList.length} total</div>
                                        </div>
                                    </div>
                                    <h3 className="text-gray-300 font-medium text-sm sm:text-base">Active Servers</h3>
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 bg-white/10 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${serverList.length > 0 ? (activeServers / serverList.length) * 100 : 0}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-green-400">+12%</span>
                                    </div>
                                </div>

                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 group">
                                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <i className="fas fa-users text-white text-sm sm:text-base" />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl sm:text-2xl font-bold text-white">{totalPlayers}</div>
                                            <div className="text-xs text-gray-400">max capacity</div>
                                        </div>
                                    </div>
                                    <h3 className="text-gray-300 font-medium text-sm sm:text-base">Total Players</h3>
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 bg-white/10 rounded-full h-2">
                                            <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full w-3/4 transition-all duration-500" />
                                        </div>
                                        <span className="text-xs text-green-400">+24%</span>
                                    </div>
                                </div>

                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 group">
                                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <i className="fas fa-credit-card text-white text-sm sm:text-base" />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl sm:text-2xl font-bold text-white">₹{monthlyCost.toLocaleString()}</div>
                                            <div className="text-xs text-gray-400">per month</div>
                                        </div>
                                    </div>
                                    <h3 className="text-gray-300 font-medium text-sm sm:text-base">Monthly Cost</h3>
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 bg-white/10 rounded-full h-2">
                                            <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full w-2/3 transition-all duration-500" />
                                        </div>
                                        <span className="text-xs text-red-400">-5%</span>
                                    </div>
                                </div>

                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300 group">
                                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <i className="fas fa-chart-line text-white text-sm sm:text-base" />
                                        </div>
                                        <div className="text-right">
                                            <div className="text-xl sm:text-2xl font-bold text-white">99.9%</div>
                                            <div className="text-xs text-gray-400">uptime</div>
                                        </div>
                                    </div>
                                    <h3 className="text-gray-300 font-medium text-sm sm:text-base">System Health</h3>
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 bg-white/10 rounded-full h-2">
                                            <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full w-full transition-all duration-500" />
                                        </div>
                                        <span className="text-xs text-green-400">+0.1%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Infrastructure Status */}
                            {systemStatus && (
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg sm:rounded-xl flex items-center justify-center">
                                                <i className="fas fa-heartbeat text-white text-sm sm:text-base" />
                                            </div>
                                            <div>
                                                <h3 className="text-lg sm:text-xl font-semibold text-white">Infrastructure Status</h3>
                                                <p className="text-gray-400 text-xs sm:text-sm">Real-time monitoring of all server nodes</p>
                                            </div>
                                        </div>
                                        <Link href="/status" className="text-blue-400 hover:text-blue-300 text-sm font-medium w-fit">
                                            View Details →
                                        </Link>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                                        {Object.entries(systemStatus.nodes).map(([nodeId, node]) => (
                                            <div key={nodeId} className="bg-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                                                <div className="flex items-center justify-between mb-2 sm:mb-3">
                                                    <h4 className="text-white font-medium text-sm sm:text-base truncate">{node.name}</h4>
                                                    <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${node.status === 'online' ? 'bg-green-400 shadow-lg shadow-green-400/50' :
                                                        node.status === 'warning' ? 'bg-yellow-400 shadow-lg shadow-yellow-400/50' :
                                                            'bg-red-400 shadow-lg shadow-red-400/50'
                                                        } animate-pulse`} />
                                                </div>
                                                <div className="space-y-1.5 sm:space-y-2">
                                                    <div className="flex justify-between text-xs sm:text-sm">
                                                        <span className="text-gray-400">Ping</span>
                                                        <span className="text-white font-mono">{node.ping}ms</span>
                                                    </div>
                                                    <div className="flex justify-between text-xs sm:text-sm">
                                                        <span className="text-gray-400">CPU</span>
                                                        <span className="text-gray-300 text-xs font-mono truncate max-w-[120px]" title={node.processor}>{node.processor}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Quick Actions</h3>
                                    <div className="space-y-3 sm:space-y-4">
                                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                                            <button className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all duration-300 group">
                                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <i className="fas fa-database text-white text-xs sm:text-sm" />
                                                </div>
                                                <span className="text-white text-xs sm:text-sm font-medium">Backups</span>
                                            </button>
                                            <button className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-white/5 rounded-lg sm:rounded-xl hover:bg-white/10 transition-all duration-300 group">
                                                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <i className="fas fa-chart-bar text-white text-xs sm:text-sm" />
                                                </div>
                                                <span className="text-white text-xs sm:text-sm font-medium">Analytics</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Recent Activity</h3>
                                    <div className="space-y-3 sm:space-y-4">
                                        <div className="flex items-center gap-3 p-2.5 sm:p-3 bg-white/5 rounded-lg">
                                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white text-xs sm:text-sm">Server deployed successfully</p>
                                                <p className="text-gray-400 text-xs">2 minutes ago</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-2.5 sm:p-3 bg-white/5 rounded-lg">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white text-xs sm:text-sm">Payment processed</p>
                                                <p className="text-gray-400 text-xs">1 hour ago</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 p-2.5 sm:p-3 bg-white/5 rounded-lg">
                                            <div className="w-2 h-2 bg-yellow-400 rounded-full flex-shrink-0" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white text-xs sm:text-sm">Backup completed</p>
                                                <p className="text-gray-400 text-xs">3 hours ago</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'servers' && (
                        <div className="space-y-4 sm:space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Your Servers</h2>
                                    <p className="text-gray-400 text-sm sm:text-base">Manage and monitor your game servers</p>
                                </div>
                            </div>
                            <ServerList />
                        </div>
                    )}

                    {activeTab === 'analytics' && (
                        <div className="space-y-4 sm:space-y-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold text-white">Analytics</h2>
                                <p className="text-gray-400 text-sm sm:text-base">Performance metrics and usage statistics</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
                                <i className="fas fa-chart-bar text-3xl sm:text-4xl text-gray-400 mb-4" />
                                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Analytics Dashboard</h3>
                                <p className="text-gray-400 text-sm sm:text-base">Coming soon - Detailed analytics and performance metrics</p>
                            </div>
                        </div>
                    )
                    }

                    {
                        activeTab === 'billing' && (
                            <div className="space-y-4 sm:space-y-6">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Billing & Invoices</h2>
                                    <p className="text-gray-400 text-sm sm:text-base">Manage your subscription and view invoices</p>
                                </div>
                                <SimpleUserInvoices />
                            </div>
                        )
                    }

                    {
                        activeTab === 'support' && (
                            <div className="space-y-4 sm:space-y-6">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Support Center</h2>
                                    <p className="text-gray-400 text-sm sm:text-base">Get help with your servers and account</p>
                                </div>

                                {/* Quick Actions */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                    <Link href="/create-ticket" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-blue-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-ticket-alt text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">Create Ticket</h3>
                                                    <p className="text-gray-400 text-sm">Get help from our support team</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link href="/support" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-green-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-life-ring text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-green-400 transition-colors">My Tickets</h3>
                                                    <p className="text-gray-400 text-sm">View and manage your tickets</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link href="/status" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-yellow-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-chart-line text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-yellow-400 transition-colors">System Status</h3>
                                                    <p className="text-gray-400 text-sm">Check service availability</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>

                                {/* Support Resources */}
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8">
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">Support Resources</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h4 className="font-medium text-white">📚 Knowledge Base</h4>
                                            <ul className="space-y-2 text-sm text-gray-400">
                                                <li>• Server Setup Guides</li>
                                                <li>• Troubleshooting Common Issues</li>
                                                <li>• Performance Optimization</li>
                                                <li>• Plugin Installation</li>
                                            </ul>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="font-medium text-white">💬 Contact Options</h4>
                                            <ul className="space-y-2 text-sm text-gray-400">
                                                <li>• 🎫 Support Tickets (24/7)</li>
                                                <li>• 📧 Email: support@novanodes.com</li>
                                                <li>• 💬 Live Chat (9 AM - 6 PM EST)</li>
                                                <li>• 📱 Discord Community</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Tickets Preview */}
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg sm:text-xl font-semibold text-white">Recent Support Activity</h3>
                                        <Link href="/support" className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                                            View All →
                                        </Link>
                                    </div>
                                    <div className="text-center py-8">
                                        <i className="fas fa-ticket-alt text-3xl text-gray-400 mb-4"></i>
                                        <p className="text-gray-400 mb-4">No recent support tickets</p>
                                        <Link href="/create-ticket">
                                            <Button variant="primary" size="sm">
                                                <i className="fas fa-plus mr-2"></i>
                                                Create Your First Ticket
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    }

                    {
                        activeTab === 'admin' && isUserAdmin && (
                            <div className="space-y-4 sm:space-y-6">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Admin Panel</h2>
                                    <p className="text-gray-400 text-sm sm:text-base">Administrative tools and system management</p>
                                </div>

                                {/* Admin Quick Actions */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                    <Link href="/admin/invoices" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-green-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-file-invoice text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-green-400 transition-colors">Admin Invoices</h3>
                                                    <p className="text-gray-400 text-sm">Manage all system invoices</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link href="/admin/tickets" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-red-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-user-shield text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">Admin Tickets</h3>
                                                    <p className="text-gray-400 text-sm">Manage all support tickets</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link href="/admin-access-demo" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-purple-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-key text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">Access Demo</h3>
                                                    <p className="text-gray-400 text-sm">Test admin access methods</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>

                                    <Link href="/status" className="group">
                                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 group-hover:border-blue-500/50">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                                                    <i className="fas fa-server text-white text-xl"></i>
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">System Status</h3>
                                                    <p className="text-gray-400 text-sm">Monitor system health</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </div>

                                {/* Admin Stats */}
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8">
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">Admin Status</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <h4 className="font-medium text-white">🔐 Access Level</h4>
                                            <div className="space-y-2 text-sm text-gray-400">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                    <span>Admin Access: Granted</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                                    <span>Role: {user?.role || 'Admin'}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                                    <span>Email: {user?.email}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="font-medium text-white">⚡ Quick Actions</h4>
                                            <div className="space-y-2 text-sm">
                                                <Link href="/admin/tickets" className="block text-red-400 hover:text-red-300">
                                                    → Manage Support Tickets
                                                </Link>
                                                <Link href="/admin/invoices" className="block text-green-400 hover:text-green-300">
                                                    → Manage System Invoices
                                                </Link>
                                                <Link href="/admin-access-demo" className="block text-purple-400 hover:text-purple-300">
                                                    → Test Admin Access
                                                </Link>
                                                <Link href="/ticket-demo" className="block text-blue-400 hover:text-blue-300">
                                                    → Demo Ticket System
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    }

                    {
                        activeTab === 'settings' && (
                            <div className="space-y-4 sm:space-y-6">
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-bold text-white">Account Settings</h2>
                                    <p className="text-gray-400 text-sm sm:text-base">Manage your account preferences and security</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center">
                                    <i className="fas fa-cog text-3xl sm:text-4xl text-gray-400 mb-4" />
                                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Settings Panel</h3>
                                    <p className="text-gray-400 text-sm sm:text-base">Coming soon - Account settings and preferences</p>
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
        </PageWrapper>
    );
};

export default DashboardPage;