'use client';

import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const footerSections = [
        {
            title: 'Services',
            links: [
                { label: 'Minecraft Hosting', href: '/minecraft' },
                { label: 'VPS Hosting', href: '/vps' },
                { label: 'Web Hosting', href: '/web' },
                { label: 'Bot Hosting', href: '/bot' },
            ]
        },
        {
            title: 'Company',
            links: [
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
                { label: 'Careers', href: '/careers' },
                { label: 'Blog', href: '/blog' },
            ]
        },
        {
            title: 'Support',
            links: [
                { label: 'Help Center', href: '/help' },
                { label: 'Documentation', href: '/docs' },
                { label: 'Status Page', href: '/status' },
                { label: 'Discord Support', href: 'https://discord.gg/dsZy7CHM5p', external: true },
            ]
        },
        {
            title: 'Legal',
            links: [
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Refund Policy', href: '/refund' },
                { label: 'Cookie Policy', href: '/cookies' },
            ]
        }
    ];

    const socialLinks = [
        { icon: 'fab fa-discord', href: 'https://discord.gg/dsZy7CHM5p', label: 'Discord' },
        { icon: 'fab fa-twitter', href: 'https://twitter.com/novanodes', label: 'Twitter' },
        { icon: 'fab fa-github', href: 'https://github.com/novanodes', label: 'GitHub' },
        { icon: 'fab fa-youtube', href: 'https://youtube.com/@novanodes', label: 'YouTube' },
    ];

    const features = [
        { icon: 'fas fa-shield-alt', text: 'DDoS Protection' },
        { icon: 'fas fa-clock', text: '99.99% Uptime' },
        { icon: 'fas fa-headset', text: '24/7 Support' },
        { icon: 'fas fa-rocket', text: 'Instant Setup' },
    ];

    return (
        <footer className="bg-dark-950 border-t border-white/10 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `
                        radial-gradient(circle at 20% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                        radial-gradient(circle at 40% 60%, rgba(16, 185, 129, 0.2) 0%, transparent 50%)
                    `
                }} />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Main Footer Content */}
                <div className="py-12 sm:py-16">
                    <div className="grid lg:grid-cols-5 gap-8">
                        {/* Brand Section */}
                        <div className="lg:col-span-2">
                            <Link href="/" className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg sm:rounded-xl flex items-center justify-center animate-robot-float">
                                    <span className="text-xl sm:text-2xl">🤖</span>
                                </div>
                                <span className="text-xl sm:text-2xl font-bold text-white font-display">Nova Nodes</span>
                            </Link>

                            <p className="text-gray-400 mb-4 sm:mb-6 leading-relaxed max-w-md text-sm sm:text-base">
                                Enterprise-grade hosting solutions for gamers, developers, and businesses.
                                Deploy high-performance servers in seconds with 99.99% uptime guarantee.
                            </p>

                            {/* Trust Indicators */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                                {features.map((feature, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 rounded-lg flex items-center justify-center">
                                            <i className={`${feature.icon} text-primary-400 text-xs sm:text-sm`} />
                                        </div>
                                        <span className="text-gray-300 text-xs sm:text-sm">{feature.text}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                                <span className="text-gray-400 text-sm">Follow us:</span>
                                <div className="flex gap-3">
                                    {socialLinks.map((social, index) => (
                                        <Link
                                            key={index}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-9 h-9 sm:w-10 sm:h-10 bg-white/5 hover:bg-white/10 rounded-lg flex items-center justify-center transition-colors group touch-manipulation"
                                            aria-label={social.label}
                                        >
                                            <i className={`${social.icon} text-gray-400 group-hover:text-primary-400 transition-colors text-sm`} />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer Links */}
                        <div className="lg:col-span-3 mt-8 lg:mt-0">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                                {footerSections.map((section, index) => (
                                    <div key={index}>
                                        <h3 className="text-white font-semibold mb-3 sm:mb-4 font-display text-sm sm:text-base">
                                            {section.title}
                                        </h3>
                                        <ul className="space-y-2 sm:space-y-3">
                                            {section.links.map((link, linkIndex) => (
                                                <li key={linkIndex}>
                                                    {link.external ? (
                                                        <a
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm flex items-center gap-1 touch-manipulation py-1"
                                                        >
                                                            {link.label}
                                                            <i className="fas fa-external-link-alt text-xs" />
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            href={link.href}
                                                            className="text-gray-400 hover:text-white transition-colors text-xs sm:text-sm block py-1 touch-manipulation"
                                                        >
                                                            {link.label}
                                                        </Link>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="py-6 sm:py-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
                        <div className="flex-1">
                            <h3 className="text-white font-semibold mb-2 font-display text-base sm:text-lg">
                                Stay Updated
                            </h3>
                            <p className="text-gray-400 text-xs sm:text-sm">
                                Get the latest updates on new features and server locations.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 md:w-64 px-3 sm:px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors text-sm"
                            />
                            <button className="px-4 sm:px-6 py-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-lg hover:from-primary-600 hover:to-secondary-600 transition-all font-medium text-sm touch-manipulation">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-4 sm:py-6 border-t border-white/10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400 text-center sm:text-left">
                            <span>© {currentYear} Nova Nodes. All rights reserved.</span>
                            <div className="flex items-center gap-1">
                                <i className="fas fa-heart text-red-400" />
                                <span>Made with love in India</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs sm:text-sm">
                            <div className="flex items-center gap-2 text-gray-400">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span>All systems operational</span>
                            </div>
                            <div className="flex items-center gap-3 sm:gap-4">
                                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors touch-manipulation">
                                    Privacy
                                </Link>
                                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors touch-manipulation">
                                    Terms
                                </Link>
                                <Link href="/status" className="text-gray-400 hover:text-white transition-colors touch-manipulation">
                                    Status
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;