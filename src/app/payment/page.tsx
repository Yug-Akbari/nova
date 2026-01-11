'use client';

import React, { useState } from 'react';
import PageWrapper from '@/components/ui/PageWrapper';
import Button from '@/components/ui/Button';

const PaymentPage = () => {
    const [activeTab, setActiveTab] = useState('methods');

    const paymentMethods = [
        {
            name: 'Credit & Debit Cards',
            icon: 'fas fa-credit-card',
            description: 'Visa, Mastercard, American Express, Discover',
            processing: 'Instant',
            fees: 'No additional fees',
            color: 'from-blue-500 to-cyan-500',
            supported: ['Visa', 'Mastercard', 'Amex', 'Discover']
        },
        {
            name: 'Debit Cards',
            icon: 'fas fa-credit-card',
            description: 'Secure debit card payments with instant processing',
            processing: 'Instant',
            fees: 'No additional fees',
            color: 'from-indigo-600 to-purple-700',
            supported: ['Visa Debit', 'Mastercard Debit', 'Maestro', 'Interac']
        },
        {
            name: 'Cryptocurrency',
            icon: 'fab fa-bitcoin',
            description: 'Bitcoin, Ethereum, and other cryptocurrencies',
            processing: '1-6 confirmations',
            fees: 'Network fees apply',
            color: 'from-orange-500 to-yellow-500',
            supported: ['Bitcoin', 'Ethereum', 'Litecoin', 'USDC']
        },
        {
            name: 'Bank Transfer',
            icon: 'fas fa-university',
            description: 'Direct bank transfers for enterprise customers',
            processing: '1-3 business days',
            fees: 'No fees for $500+',
            color: 'from-green-500 to-emerald-500',
            supported: ['Wire Transfer', 'ACH', 'SEPA']
        },
        {
            name: 'Digital Wallets',
            icon: 'fas fa-wallet',
            description: 'Apple Pay, Google Pay, and other digital wallets',
            processing: 'Instant',
            fees: 'No additional fees',
            color: 'from-purple-500 to-indigo-500',
            supported: ['Apple Pay', 'Google Pay', 'Samsung Pay']
        },
        {
            name: 'Gift Cards & Credits',
            icon: 'fas fa-gift',
            description: 'Nova Nodes gift cards and account credits',
            processing: 'Instant',
            fees: 'No fees',
            color: 'from-pink-500 to-rose-500',
            supported: ['Gift Cards', 'Account Credits', 'Promotional Codes']
        }
    ];

    const securityFeatures = [
        {
            icon: 'fas fa-shield-alt',
            title: 'SSL Encryption',
            description: 'All payment data is encrypted with 256-bit SSL encryption during transmission.'
        },
        {
            icon: 'fas fa-lock',
            title: 'PCI DSS Compliant',
            description: 'We maintain the highest level of PCI DSS compliance for secure payment processing.'
        },
        {
            icon: 'fas fa-eye-slash',
            title: 'No Data Storage',
            description: 'We never store your payment information on our servers for maximum security.'
        },
        {
            icon: 'fas fa-user-shield',
            title: 'Fraud Protection',
            description: 'Advanced fraud detection and prevention systems protect your transactions.'
        },
        {
            icon: 'fas fa-certificate',
            title: '3D Secure',
            description: 'Additional authentication layer for credit card transactions when required.'
        },
        {
            icon: 'fas fa-history',
            title: 'Transaction Monitoring',
            description: '24/7 monitoring of all transactions for suspicious activity and anomalies.'
        }
    ];

    const billingOptions = [
        {
            title: 'Monthly Billing',
            description: 'Pay month-to-month with no long-term commitment',
            icon: 'fas fa-calendar-alt',
            features: ['No setup fees', 'Cancel anytime', 'Flexible scaling', 'Monthly invoices']
        },
        {
            title: 'Annual Billing',
            description: 'Save up to 20% with annual prepayment',
            icon: 'fas fa-calendar-check',
            features: ['20% discount', 'Priority support', 'Free migrations', 'Annual invoices']
        },
        {
            title: 'Enterprise Billing',
            description: 'Custom billing terms for large organizations',
            icon: 'fas fa-building',
            features: ['Custom terms', 'Net 30/60/90', 'Volume discounts', 'Dedicated account manager']
        }
    ];

    const currencies = [
        { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
        { code: 'USD', name: 'US Dollar', symbol: '$' },
        { code: 'EUR', name: 'Euro', symbol: '€' },
        { code: 'GBP', name: 'British Pound', symbol: '£' },
        { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
        { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
        { code: 'JPY', name: 'Japanese Yen', symbol: '¥' }
    ];

    const faqs = [
        {
            question: 'When will I be charged?',
            answer: 'You are charged immediately upon server deployment. For monthly plans, you\'ll be billed on the same date each month. Annual plans are charged upfront with a 20% discount.'
        },
        {
            question: 'Can I change my payment method?',
            answer: 'Yes, you can update your payment method anytime in your account dashboard. Changes take effect on your next billing cycle.'
        },
        {
            question: 'Do you offer refunds?',
            answer: 'We offer a 7-day money-back guarantee for new customers. Refunds are processed within 5-10 business days to your original payment method.'
        },
        {
            question: 'Are there any hidden fees?',
            answer: 'No hidden fees! Our pricing is transparent. The only additional costs might be optional add-ons like extra backups or premium support.'
        },
        {
            question: 'What happens if my payment fails?',
            answer: 'We\'ll retry the payment automatically and send you notifications. If payment fails after 7 days, your service may be suspended until payment is resolved.'
        },
        {
            question: 'Can I get invoices for my payments?',
            answer: 'Yes, detailed invoices are automatically generated and sent to your email after each payment. You can also download them from your dashboard.'
        }
    ];

    return (
        <PageWrapper currentPage="payment">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
                            <i className="fas fa-credit-card text-green-400" />
                            <span className="text-green-400 font-medium">Payment Information</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 font-display">
                            Secure & Flexible
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400"> Payment Options</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            We support multiple payment methods and currencies to make it easy for customers worldwide 
                            to pay for our services securely and conveniently.
                        </p>
                    </div>
                </div>
            </section>

            {/* Tab Navigation */}
            <section className="py-8" data-scroll-animate>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center">
                        <div className="glass rounded-xl p-2 inline-flex space-x-2">
                            {[
                                { id: 'methods', label: 'Payment Methods', icon: 'fas fa-credit-card' },
                                { id: 'security', label: 'Security', icon: 'fas fa-shield-alt' },
                                { id: 'billing', label: 'Billing Options', icon: 'fas fa-file-invoice' },
                                { id: 'faq', label: 'FAQ', icon: 'fas fa-question-circle' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                                        activeTab === tab.id
                                            ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                            : 'text-gray-300 hover:text-white hover:bg-slate-800/50'
                                    }`}
                                >
                                    <i className={`${tab.icon} text-sm`} />
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Methods */}
            {activeTab === 'methods' && (
                <section className="py-20" data-scroll-animate>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                                Accepted Payment Methods
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                Choose from a variety of secure payment options that work best for you.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {paymentMethods.map((method, index) => (
                                <div key={index} className="glass glass-hover rounded-xl p-6">
                                    <div className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center mb-4`}>
                                        <i className={`${method.icon} text-white text-2xl`} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {method.name}
                                    </h3>
                                    <p className="text-gray-400 mb-4">
                                        {method.description}
                                    </p>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Processing:</span>
                                            <span className="text-green-400">{method.processing}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-500">Fees:</span>
                                            <span className="text-blue-400">{method.fees}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-slate-700">
                                        <div className="text-xs text-gray-500 mb-2">Supported:</div>
                                        <div className="flex flex-wrap gap-1">
                                            {method.supported.map((item, idx) => (
                                                <span key={idx} className="bg-slate-800 text-gray-300 px-2 py-1 rounded text-xs">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Supported Currencies */}
                        <div className="mt-16">
                            <h3 className="text-2xl font-bold text-white mb-8 text-center">
                                Supported Currencies
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                                {currencies.map((currency, index) => (
                                    <div key={index} className="glass rounded-lg p-4 text-center">
                                        <div className="text-2xl font-bold text-white mb-1">
                                            {currency.symbol}
                                        </div>
                                        <div className="text-sm text-gray-400">
                                            {currency.code}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            {currency.name}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Security */}
            {activeTab === 'security' && (
                <section className="py-20" data-scroll-animate>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                                Payment Security
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                Your payment information is protected by industry-leading security measures.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {securityFeatures.map((feature, index) => (
                                <div key={index} className="glass glass-hover rounded-xl p-6">
                                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                                        <i className={`${feature.icon} text-white text-xl`} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Security Certifications */}
                        <div className="mt-16 text-center">
                            <h3 className="text-2xl font-bold text-white mb-8">
                                Security Certifications
                            </h3>
                            <div className="flex justify-center items-center space-x-8 flex-wrap gap-4">
                                <div className="glass rounded-lg p-4">
                                    <div className="text-green-400 font-bold">PCI DSS</div>
                                    <div className="text-xs text-gray-500">Level 1 Compliant</div>
                                </div>
                                <div className="glass rounded-lg p-4">
                                    <div className="text-blue-400 font-bold">SSL/TLS</div>
                                    <div className="text-xs text-gray-500">256-bit Encryption</div>
                                </div>
                                <div className="glass rounded-lg p-4">
                                    <div className="text-purple-400 font-bold">SOC 2</div>
                                    <div className="text-xs text-gray-500">Type II Certified</div>
                                </div>
                                <div className="glass rounded-lg p-4">
                                    <div className="text-orange-400 font-bold">GDPR</div>
                                    <div className="text-xs text-gray-500">Compliant</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Billing Options */}
            {activeTab === 'billing' && (
                <section className="py-20" data-scroll-animate>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                                Flexible Billing Options
                            </h2>
                            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                                Choose the billing cycle that works best for your business needs.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {billingOptions.map((option, index) => (
                                <div key={index} className="glass glass-hover rounded-xl p-8 text-center">
                                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                                        <i className={`${option.icon} text-white text-2xl`} />
                                    </div>
                                    <h3 className="text-2xl font-semibold text-white mb-3">
                                        {option.title}
                                    </h3>
                                    <p className="text-gray-400 mb-6">
                                        {option.description}
                                    </p>
                                    <ul className="space-y-3">
                                        {option.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-center justify-center space-x-2">
                                                <i className="fas fa-check text-green-400 text-sm" />
                                                <span className="text-gray-300 text-sm">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Invoice Information */}
                        <div className="mt-16 glass rounded-xl p-8">
                            <div className="grid lg:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">
                                        Invoice & Receipt Management
                                    </h3>
                                    <ul className="space-y-3 text-gray-300">
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-green-400 mt-1" />
                                            <span>Automatic invoice generation and email delivery</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-green-400 mt-1" />
                                            <span>Detailed breakdown of all charges and taxes</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-green-400 mt-1" />
                                            <span>Download invoices in PDF format</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-green-400 mt-1" />
                                            <span>Historical invoice archive in your dashboard</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-4">
                                        Enterprise Features
                                    </h3>
                                    <ul className="space-y-3 text-gray-300">
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-blue-400 mt-1" />
                                            <span>Custom purchase orders and billing terms</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-blue-400 mt-1" />
                                            <span>Multiple billing contacts and approvers</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-blue-400 mt-1" />
                                            <span>Consolidated billing for multiple accounts</span>
                                        </li>
                                        <li className="flex items-start space-x-3">
                                            <i className="fas fa-check-circle text-blue-400 mt-1" />
                                            <span>Dedicated account manager support</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* FAQ */}
            {activeTab === 'faq' && (
                <section className="py-20" data-scroll-animate>
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
                                Payment FAQ
                            </h2>
                            <p className="text-xl text-gray-400">
                                Common questions about payments and billing
                            </p>
                        </div>

                        <div className="space-y-6">
                            {faqs.map((faq, index) => (
                                <div key={index} className="glass rounded-xl p-6">
                                    <h3 className="text-lg font-semibold text-white mb-3">
                                        {faq.question}
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Contact Support */}
            <section className="py-20" data-scroll-animate>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="glass glass-hover rounded-2xl p-12">
                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-headset text-white text-2xl" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-display">
                            Need Payment Help?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            Our billing support team is available 24/7 to help with payment questions, 
                            invoice issues, or billing concerns.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a 
                                href="mailto:billing@novanodes.com"
                                className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white px-8 py-4 rounded-xl font-medium transition-all duration-300"
                            >
                                <i className="fas fa-envelope" />
                                <span>Email Billing Support</span>
                            </a>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-slate-600 text-gray-300 hover:text-white hover:border-slate-500"
                            >
                                <i className="fas fa-comments mr-2" />
                                Live Chat
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </PageWrapper>
    );
};

export default PaymentPage;