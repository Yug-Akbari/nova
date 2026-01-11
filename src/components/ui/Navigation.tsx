'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { isAdminUser } from '@/utils/adminCheck';
import Button from '@/components/ui/Button';

interface NavigationProps {
    currentPage?: string;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage = 'home' }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isOtherDropdownOpen, setIsOtherDropdownOpen] = useState(false);
    const { isAuthenticated, user, logout } = useAuth();
    const mobileMenuRef = useRef<HTMLDivElement>(null);
    const otherDropdownRef = useRef<HTMLDivElement>(null);

    // Close mobile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
                setIsMobileMenuOpen(false);
            }
            if (otherDropdownRef.current && !otherDropdownRef.current.contains(event.target as Node)) {
                setIsOtherDropdownOpen(false);
            }
        };

        if (isMobileMenuOpen || isOtherDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMobileMenuOpen, isOtherDropdownOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsOtherDropdownOpen(false);
    }, [currentPage]);

    const navItems = [
        { href: '/', label: 'Home', id: 'home' },
        { href: '/minecraft', label: 'Minecraft', id: 'minecraft' },
        { href: '/vps', label: 'VPS', id: 'vps' },
        { href: '/web', label: 'Web Hosting', id: 'web' },
        { href: '/bot', label: 'Bot Hosting', id: 'bot' },
        { href: '/domain', label: 'Domain Hosting', id: 'domain' },
    ];

    const otherLinks = [
        { href: '/about', label: 'About Us', icon: 'fas fa-info-circle', id: 'about' },
        { href: '/legal', label: 'Legal Policies', icon: 'fas fa-gavel', id: 'legal' },
        { href: '/contact', label: 'Contact Us', icon: 'fas fa-envelope', id: 'contact' },
        { href: '/partner', label: 'Partner', icon: 'fas fa-handshake', id: 'partner' },
        { href: '/payment', label: 'Payment', icon: 'fas fa-credit-card', id: 'payment' },
        { href: '/support', label: 'Support Center', icon: 'fas fa-life-ring', id: 'support' },
        { href: '/create-ticket', label: 'Create Ticket', icon: 'fas fa-ticket-alt', id: 'create-ticket' },
    ];

    // Admin-only links
    const adminLinks = [
        { href: '/admin/tickets', label: 'Admin Tickets', icon: 'fas fa-headset', id: 'admin-tickets' },
        { href: '/admin/invoices', label: 'Admin Invoices', icon: 'fas fa-file-invoice-dollar', id: 'admin-invoices' },
    ];

    // Check if user is admin
    const isUserAdmin = isAdminUser(user);

    // Combine links based on admin status
    const allOtherLinks = isUserAdmin ? [...otherLinks, ...adminLinks] : otherLinks;

    // Check if any "Other" page is currently active
    const isOtherPageActive = allOtherLinks.some(link => link.id === currentPage);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-white/10 sticky" ref={mobileMenuRef}>
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left Section - Logo */}
                    <div className="flex items-center flex-shrink-0">
                        <Link 
                            href="/" 
                            className="flex items-center space-x-3"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.href = '/';
                            }}
                        >
                            <img 
                                src="/assets/nova-logo.gif" 
                                alt="Nova Nodes Logo" 
                                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                            />
                            <span className="text-lg sm:text-xl font-bold text-white">Nova Nodes</span>
                        </Link>
                    </div>

                    {/* Middle Section - Navigation Pages */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.id}
                                href={item.href}
                                className={`relative text-sm font-medium transition-all duration-300 ${
                                    currentPage === item.id 
                                        ? 'text-blue-400' 
                                        : 'text-gray-300 hover:text-white'
                                }`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    window.location.href = item.href;
                                }}
                            >
                                {item.label}
                                {/* Active page underline */}
                                {currentPage === item.id && (
                                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                                )}
                            </Link>
                        ))}

                        {/* Other Dropdown */}
                        <div className="relative" ref={otherDropdownRef}>
                            <button
                                className={`relative text-sm font-medium flex items-center space-x-1 transition-all duration-300 ${
                                    isOtherPageActive 
                                        ? 'text-blue-400' 
                                        : 'text-gray-300 hover:text-white'
                                }`}
                                onClick={() => setIsOtherDropdownOpen(!isOtherDropdownOpen)}
                                onMouseEnter={() => setIsOtherDropdownOpen(true)}
                            >
                                <span>Other</span>
                                <i className={`fas fa-chevron-down text-xs transition-transform ${isOtherDropdownOpen ? 'rotate-180' : ''}`}></i>
                                {/* Active page underline for Other dropdown */}
                                {isOtherPageActive && (
                                    <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                                )}
                            </button>

                            {/* Dropdown Menu */}
                            {isOtherDropdownOpen && (
                                <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl py-2 z-50">
                                    {allOtherLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className={`flex items-center space-x-3 px-4 py-3 transition-all duration-300 ${
                                                currentPage === link.id
                                                    ? 'text-blue-400 bg-blue-500/20 border-r-2 border-blue-400'
                                                    : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                                            }`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsOtherDropdownOpen(false);
                                                window.location.href = link.href;
                                            }}
                                        >
                                            <i className={`${link.icon} w-4 ${currentPage === link.id ? 'text-blue-400' : 'text-blue-400'}`}></i>
                                            <span className="text-sm font-medium">{link.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Section - Dashboard/Auth */}
                    <div className="hidden md:flex items-center space-x-4">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-4">
                                <Link 
                                    href="/dashboard" 
                                    className="text-gray-300 hover:text-white text-sm font-medium"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href = '/dashboard';
                                    }}
                                >
                                    <i className="fas fa-tachometer-alt mr-2"></i>
                                    Dashboard
                                </Link>
                                <button
                                    onClick={logout}
                                    className="text-gray-300 hover:text-red-400 text-sm font-medium transition-colors duration-300 flex items-center"
                                >
                                    <i className="fas fa-sign-out-alt mr-2"></i>
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link 
                                    href="/login"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href = '/login';
                                    }}
                                >
                                    <Button variant="ghost" size="sm">Login</Button>
                                </Link>
                                <Link 
                                    href="/register"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href = '/register';
                                    }}
                                >
                                    <Button variant="primary" size="sm">Sign Up</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-t border-white/10 shadow-2xl z-50">
                        <div className="px-4 py-6 space-y-2">
                            {/* Mobile Navigation Links */}
                            {navItems.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`block px-4 py-4 rounded-lg text-base font-medium transition-all duration-300 ${
                                        currentPage === item.id
                                            ? 'text-blue-400 bg-blue-500/20 border-l-4 border-blue-400 shadow-lg shadow-blue-500/20'
                                            : 'text-gray-300 hover:text-white hover:bg-slate-800'
                                    }`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsMobileMenuOpen(false);
                                        window.location.href = item.href;
                                    }}
                                >
                                    {item.label}
                                </Link>
                            ))}

                            {/* Mobile Other Links */}
                            <div className="pt-4 mt-4 border-t border-white/10">
                                <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Other
                                </div>
                                {allOtherLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 ${
                                            currentPage === link.id
                                                ? 'text-blue-400 bg-blue-500/20 border-l-4 border-blue-400 shadow-lg shadow-blue-500/20'
                                                : 'text-gray-300 hover:text-white hover:bg-slate-800'
                                        }`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            setIsMobileMenuOpen(false);
                                            window.location.href = link.href;
                                        }}
                                    >
                                        <i className={`${link.icon} w-5 ${currentPage === link.id ? 'text-blue-400' : 'text-blue-400'}`}></i>
                                        <span>{link.label}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Auth Section */}
                            <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            className="block px-4 py-4 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-slate-800 transition-colors"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsMobileMenuOpen(false);
                                                window.location.href = '/dashboard';
                                            }}
                                        >
                                            <i className="fas fa-tachometer-alt mr-3 text-blue-400"></i>
                                            Dashboard
                                        </Link>
                                        <div className="px-4 py-3 text-sm text-gray-400 bg-slate-800 rounded-lg">
                                            <i className="fas fa-user mr-2 text-blue-400"></i>
                                            Signed in as {user?.fullName?.split(' ')[0] || user?.email}
                                        </div>
                                        <button
                                            onClick={() => {
                                                logout();
                                                setIsMobileMenuOpen(false);
                                            }}
                                            className="w-full px-4 py-4 rounded-lg text-base font-medium text-gray-300 hover:text-red-400 hover:bg-red-500/10 transition-colors text-left"
                                        >
                                            <i className="fas fa-sign-out-alt mr-3 text-red-400"></i>
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <div className="px-4 space-y-3">
                                        <Link 
                                            href="/login" 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsMobileMenuOpen(false);
                                                window.location.href = '/login';
                                            }}
                                        >
                                            <Button variant="ghost" size="sm" className="w-full py-3 text-base">
                                                <i className="fas fa-sign-in-alt mr-2"></i>
                                                Login
                                            </Button>
                                        </Link>
                                        <Link 
                                            href="/register" 
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setIsMobileMenuOpen(false);
                                                window.location.href = '/register';
                                            }}
                                        >
                                            <Button variant="primary" size="sm" className="w-full py-3 text-base">
                                                <i className="fas fa-user-plus mr-2"></i>
                                                Sign Up
                                            </Button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navigation;