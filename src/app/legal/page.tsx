'use client';

import React, { useState } from 'react';
import PageWrapper from '@/components/ui/PageWrapper';

const LegalPage = () => {
    const [activeTab, setActiveTab] = useState('terms');

    const tabs = [
        { id: 'terms', label: 'Terms of Service', icon: 'fas fa-file-contract' },
        { id: 'privacy', label: 'Privacy Policy', icon: 'fas fa-shield-alt' },
        { id: 'acceptable', label: 'Acceptable Use', icon: 'fas fa-check-circle' },
        { id: 'refund', label: 'Refund Policy', icon: 'fas fa-money-bill-wave' },
        { id: 'sla', label: 'Service Level Agreement', icon: 'fas fa-handshake' }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'terms':
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">1. Agreement to Terms</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                By accessing and using Nova Nodes services, you accept and agree to be bound by the terms 
                                and provision of this agreement. If you do not agree to abide by the above, please do not 
                                use this service.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">2. Service Description</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Nova Nodes provides game server hosting, VPS hosting, web hosting, and related services. 
                                We reserve the right to modify, suspend, or discontinue any aspect of our services at any time.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">3. Account Responsibilities</h3>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• You are responsible for maintaining the confidentiality of your account credentials</li>
                                <li>• You must provide accurate and complete information when creating an account</li>
                                <li>• You are responsible for all activities that occur under your account</li>
                                <li>• You must notify us immediately of any unauthorized use of your account</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">4. Payment Terms</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                All services are billed in advance. Failure to pay may result in service suspension or 
                                termination. Prices are subject to change with 30 days notice.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">5. Service Limitations</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                While we strive for 99.99% uptime, we cannot guarantee uninterrupted service. We are not 
                                liable for any damages resulting from service interruptions or data loss.
                            </p>
                        </div>
                    </div>
                );

            case 'privacy':
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Information We Collect</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                We collect information you provide directly to us, such as when you create an account, 
                                make a purchase, or contact us for support.
                            </p>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Account information (name, email, billing details)</li>
                                <li>• Usage data and server statistics</li>
                                <li>• Support communications</li>
                                <li>• Payment information (processed securely by third parties)</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">How We Use Your Information</h3>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• To provide and maintain our services</li>
                                <li>• To process payments and send billing notifications</li>
                                <li>• To provide customer support</li>
                                <li>• To improve our services and develop new features</li>
                                <li>• To comply with legal obligations</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Data Security</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                We implement appropriate security measures to protect your personal information against 
                                unauthorized access, alteration, disclosure, or destruction.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Your Rights</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                You have the right to access, update, or delete your personal information. Contact us 
                                at privacy@novanodes.com for any privacy-related requests.
                            </p>
                        </div>
                    </div>
                );

            case 'acceptable':
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Prohibited Activities</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                The following activities are strictly prohibited on our platform:
                            </p>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Illegal activities or content that violates applicable laws</li>
                                <li>• Harassment, abuse, or threatening behavior</li>
                                <li>• Spam, phishing, or fraudulent activities</li>
                                <li>• Malware, viruses, or malicious code</li>
                                <li>• Copyright infringement or intellectual property violations</li>
                                <li>• Resource abuse or attempts to compromise our infrastructure</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Resource Usage</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                You must use resources responsibly and within the limits of your plan. Excessive resource 
                                usage that affects other customers may result in service limitations or termination.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Content Guidelines</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                All content hosted on our platform must comply with applicable laws and regulations. 
                                We reserve the right to remove content that violates our policies.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Enforcement</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Violations of this policy may result in warnings, service suspension, or account termination. 
                                We reserve the right to take appropriate action to protect our platform and users.
                            </p>
                        </div>
                    </div>
                );

            case 'refund':
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Refund Eligibility</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                We offer refunds under the following conditions:
                            </p>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Service cancellation within 7 days of initial purchase</li>
                                <li>• Significant service outages exceeding our SLA commitments</li>
                                <li>• Technical issues that prevent service usage (case-by-case basis)</li>
                                <li>• Billing errors or duplicate charges</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Refund Process</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                To request a refund, contact our support team with your account details and reason for 
                                the refund request. Refunds are processed within 5-10 business days.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Non-Refundable Items</h3>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Setup fees and one-time charges</li>
                                <li>• Domain registrations and renewals</li>
                                <li>• Third-party software licenses</li>
                                <li>• Services used for more than 7 days</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Partial Refunds</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                In cases of service downtime exceeding our SLA, we may provide service credits or 
                                partial refunds based on the duration and impact of the outage.
                            </p>
                        </div>
                    </div>
                );

            case 'sla':
                return (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Uptime Guarantee</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                Nova Nodes guarantees 99.99% uptime for all hosting services. This translates to a 
                                maximum of 4.32 minutes of downtime per month.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Service Credits</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                If we fail to meet our uptime guarantee, you may be eligible for service credits:
                            </p>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• 99.9% - 99.99% uptime: 5% service credit</li>
                                <li>• 99.0% - 99.9% uptime: 10% service credit</li>
                                <li>• Below 99.0% uptime: 25% service credit</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Exclusions</h3>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                The following are not covered under our SLA:
                            </p>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Scheduled maintenance (with 24-hour notice)</li>
                                <li>• Issues caused by customer configuration or content</li>
                                <li>• Third-party service failures beyond our control</li>
                                <li>• DDoS attacks or other malicious activities</li>
                                <li>• Force majeure events</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold text-white mb-4">Support Response Times</h3>
                            <ul className="text-gray-300 space-y-2 ml-6">
                                <li>• Critical issues: 15 minutes</li>
                                <li>• High priority: 1 hour</li>
                                <li>• Medium priority: 4 hours</li>
                                <li>• Low priority: 24 hours</li>
                            </ul>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <PageWrapper currentPage="legal">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-gavel text-purple-400" />
                            <span className="text-purple-400 font-medium">Legal Information</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 font-display">
                            Legal Policies &
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"> Terms</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            Transparency is important to us. Review our policies, terms of service, and legal agreements 
                            to understand how we protect your rights and data.
                        </p>
                    </div>
                </div>
            </section>

            {/* Legal Content */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar Navigation */}
                        <div className="lg:col-span-1">
                            <div className="glass rounded-xl p-6 sticky top-24">
                                <h3 className="text-lg font-semibold text-white mb-4">Legal Documents</h3>
                                <nav className="space-y-2">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                                                activeTab === tab.id
                                                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                                                    : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                                            }`}
                                        >
                                            <i className={`${tab.icon} w-4`} />
                                            <span className="text-sm font-medium">{tab.label}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="lg:col-span-3">
                            <div className="glass rounded-xl p-8">
                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-white mb-2 font-display">
                                        {tabs.find(tab => tab.id === activeTab)?.label}
                                    </h2>
                                    <p className="text-gray-400">
                                        Last updated: January 1, 2024
                                    </p>
                                </div>

                                {renderContent()}

                                <div className="mt-12 pt-8 border-t border-slate-700">
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm text-gray-400">
                                            Questions about our policies? Contact us at legal@novanodes.com
                                        </div>
                                        <div className="text-sm text-gray-500">
                                            Version 2.1
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass glass-hover rounded-2xl p-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-question-circle text-white text-2xl" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
                            Have Questions?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            Our legal team is here to help clarify any questions about our policies or terms of service.
                        </p>
                        <a 
                            href="mailto:legal@novanodes.com"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300"
                        >
                            <i className="fas fa-envelope" />
                            <span>Contact Legal Team</span>
                        </a>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default LegalPage;