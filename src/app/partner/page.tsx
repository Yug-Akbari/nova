'use client';

import React, { useState } from 'react';
import PageWrapper from '@/components/ui/PageWrapper';
import Button from '@/components/ui/Button';

const PartnerPage = () => {
    const [activeProgram, setActiveProgram] = useState('reseller');

    const partnerPrograms = [
        {
            id: 'reseller',
            title: 'Reseller Program',
            icon: 'fas fa-store',
            description: 'Sell our services under your brand',
            commission: 'Up to 30%',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            id: 'affiliate',
            title: 'Affiliate Program',
            icon: 'fas fa-handshake',
            description: 'Earn commissions for referrals',
            commission: 'Up to 20%',
            color: 'from-green-500 to-emerald-500'
        },
        {
            id: 'technology',
            title: 'Technology Partners',
            icon: 'fas fa-cogs',
            description: 'Integrate with our platform',
            commission: 'Revenue Share',
            color: 'from-purple-500 to-indigo-500'
        },
        {
            id: 'enterprise',
            title: 'Enterprise Partners',
            icon: 'fas fa-building',
            description: 'Large-scale partnerships',
            commission: 'Custom Terms',
            color: 'from-orange-500 to-red-500'
        }
    ];

    const benefits = [
        {
            icon: 'fas fa-dollar-sign',
            title: 'Competitive Commissions',
            description: 'Earn up to 30% commission on all sales with transparent tracking and monthly payouts.'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Marketing Support',
            description: 'Access to marketing materials, co-branded content, and promotional campaigns.'
        },
        {
            icon: 'fas fa-headset',
            title: 'Dedicated Support',
            description: 'Priority support channel and dedicated partner success manager.'
        },
        {
            icon: 'fas fa-graduation-cap',
            title: 'Training & Certification',
            description: 'Comprehensive training programs and certification courses for your team.'
        },
        {
            icon: 'fas fa-tools',
            title: 'Partner Portal',
            description: 'Advanced dashboard with analytics, commission tracking, and sales tools.'
        },
        {
            icon: 'fas fa-trophy',
            title: 'Performance Rewards',
            description: 'Bonus incentives, exclusive events, and recognition for top performers.'
        }
    ];

    const currentPartners = [
        {
            name: 'GameHost Pro',
            logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            type: 'Reseller Partner',
            description: 'Leading Minecraft hosting provider in Europe'
        },
        {
            name: 'CloudTech Solutions',
            logo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            type: 'Technology Partner',
            description: 'Cloud infrastructure and automation tools'
        },
        {
            name: 'ServerMaster',
            logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            type: 'Affiliate Partner',
            description: 'Gaming community and server management'
        },
        {
            name: 'Enterprise Gaming Corp',
            logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
            type: 'Enterprise Partner',
            description: 'Large-scale gaming infrastructure solutions'
        }
    ];

    const requirements = {
        reseller: [
            'Established business with hosting experience',
            'Minimum $10,000 monthly revenue commitment',
            'Technical support capabilities',
            'Marketing and sales team',
            'Legal business registration'
        ],
        affiliate: [
            'Active online presence or community',
            'Relevant audience in gaming/hosting',
            'Content creation capabilities',
            'Social media following (1000+ followers)',
            'Commitment to promoting our services'
        ],
        technology: [
            'Established technology company',
            'Compatible products or services',
            'Technical integration capabilities',
            'Shared customer base',
            'Long-term partnership commitment'
        ],
        enterprise: [
            'Large enterprise organization',
            'Significant hosting requirements',
            'Strategic partnership potential',
            'Global presence or reach',
            'Custom integration needs'
        ]
    };

    const [formData, setFormData] = useState({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        website: '',
        programType: 'reseller',
        experience: '',
        message: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Partner application submitted:', formData);
        // Handle form submission
    };

    return (
        <PageWrapper currentPage="partner">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-handshake text-orange-400" />
                            <span className="text-orange-400 font-medium">Partnership Opportunities</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 font-display">
                            Grow Your Business with
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400"> Nova Nodes</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            Join our partner ecosystem and unlock new revenue streams. Whether you're a reseller, 
                            affiliate, or technology partner, we have programs designed to help you succeed.
                        </p>
                    </div>
                </div>
            </section>

            {/* Partner Programs */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                            Partnership Programs
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Choose the partnership model that best fits your business goals and capabilities.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {partnerPrograms.map((program) => (
                            <button
                                key={program.id}
                                onClick={() => setActiveProgram(program.id)}
                                className={`glass glass-hover rounded-xl p-6 text-center transition-all duration-300 ${
                                    activeProgram === program.id 
                                        ? 'border-2 border-orange-500/50 bg-orange-500/10' 
                                        : 'border border-slate-700/50'
                                }`}
                            >
                                <div className={`w-16 h-16 bg-gradient-to-r ${program.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                                    <i className={`${program.icon} text-white text-2xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {program.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-3">
                                    {program.description}
                                </p>
                                <div className="text-orange-400 font-medium">
                                    {program.commission}
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Program Details */}
                    <div className="glass rounded-xl p-8">
                        <div className="grid lg:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    {partnerPrograms.find(p => p.id === activeProgram)?.title} Requirements
                                </h3>
                                <ul className="space-y-3">
                                    {requirements[activeProgram as keyof typeof requirements].map((req, index) => (
                                        <li key={index} className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-green-400 mt-1 flex-shrink-0" />
                                            <span className="text-gray-300">{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    What You Get
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <i className="fas fa-dollar-sign text-green-400" />
                                        <span className="text-gray-300">Competitive commission structure</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <i className="fas fa-headset text-blue-400" />
                                        <span className="text-gray-300">Dedicated partner support</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <i className="fas fa-chart-line text-purple-400" />
                                        <span className="text-gray-300">Marketing resources and tools</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <i className="fas fa-graduation-cap text-orange-400" />
                                        <span className="text-gray-300">Training and certification</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                            Partner Benefits
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            We invest in our partners' success with comprehensive support and resources.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="glass glass-hover rounded-xl p-6">
                                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                                    <i className={`${benefit.icon} text-white text-xl`} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-400">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Current Partners */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                            Our Partners
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Join a growing network of successful partners worldwide.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {currentPartners.map((partner, index) => (
                            <div key={index} className="glass glass-hover rounded-xl p-6 text-center">
                                <img 
                                    src={partner.logo}
                                    alt={partner.name}
                                    className="w-16 h-16 rounded-lg mx-auto mb-4 object-cover"
                                />
                                <h3 className="text-lg font-semibold text-white mb-1">
                                    {partner.name}
                                </h3>
                                <div className="text-orange-400 text-sm font-medium mb-2">
                                    {partner.type}
                                </div>
                                <p className="text-gray-400 text-sm">
                                    {partner.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Form */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="glass rounded-xl p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                                Apply for Partnership
                            </h2>
                            <p className="text-xl text-gray-400">
                                Ready to join our partner network? Fill out the application below.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Company Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                                        placeholder="Your company name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Contact Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="contactName"
                                        value={formData.contactName}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                                        placeholder="Your full name"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                                        placeholder="your@company.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Website
                                    </label>
                                    <input
                                        type="url"
                                        name="website"
                                        value={formData.website}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors"
                                        placeholder="https://yourcompany.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Program Type *
                                    </label>
                                    <select
                                        name="programType"
                                        value={formData.programType}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-orange-500 transition-colors"
                                    >
                                        <option value="reseller">Reseller Program</option>
                                        <option value="affiliate">Affiliate Program</option>
                                        <option value="technology">Technology Partner</option>
                                        <option value="enterprise">Enterprise Partner</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Experience & Background
                                </label>
                                <textarea
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                                    placeholder="Tell us about your company's experience in hosting, gaming, or related industries..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Additional Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                                    placeholder="Any additional information you'd like to share..."
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500"
                            >
                                <i className="fas fa-paper-plane mr-2" />
                                Submit Application
                            </Button>
                        </form>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass glass-hover rounded-2xl p-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-rocket text-white text-2xl" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
                            Ready to Partner with Us?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            Join our growing network of successful partners and unlock new revenue opportunities 
                            in the gaming and hosting industry.
                        </p>
                        <a 
                            href="mailto:partners@novanodes.com"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300"
                        >
                            <i className="fas fa-envelope" />
                            <span>Contact Partner Team</span>
                        </a>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default PartnerPage;