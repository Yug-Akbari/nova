'use client';

import React, { useState } from 'react';
import { ServerConfig } from '@/types';
import { paymentManager, formatCurrency, calculateTotal } from '@/utils/payment';
import { pricingCalculator } from '@/utils/pricing';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

export default function PaymentDemoPage() {
    const { isAuthenticated, login } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const demoConfig: ServerConfig = {
        ram: 4,
        cpu: 4,
        storage: 100,
        players: 50,
        location: 'mumbai'
    };

    const pricing = pricingCalculator.getComponentBreakdown(demoConfig);
    const total = calculateTotal(pricing.total);

    const handleTestPayment = async () => {
        if (!isAuthenticated) {
            // For demo, use test credentials
            const loginResult = await login('test@example.com', 'password');
            if (!loginResult.success) {
                setResult('Please login first to test payment');
                return;
            }
        }

        setIsProcessing(true);
        setResult(null);

        try {
            const paymentResult = await paymentManager.completePayment(demoConfig, total, 'purchase');

            if (paymentResult.success) {
                setResult(`Payment initiated successfully! Order ID: ${paymentResult.orderId}`);
            } else {
                setResult(`Payment failed: ${paymentResult.error}`);
            }
        } catch (error) {
            setResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsProcessing(false);
        }
    };

    const handleTestSDK = async () => {
        setIsProcessing(true);
        setResult(null);

        try {
            await paymentManager.loadCashfreeSDK();
            setResult('✅ Cashfree SDK loaded successfully!');
        } catch (error) {
            setResult(`❌ SDK loading failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 py-12">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-4">
                        Cashfree Payment <span className="gradient-text">Integration Demo</span>
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Test the complete payment flow with Cashfree integration
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Demo Configuration */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <i className="fas fa-server text-primary-400" />
                            Demo Server Configuration
                        </h2>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between">
                                <span className="text-gray-400">RAM:</span>
                                <span className="text-white font-medium">{demoConfig.ram}GB</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">CPU:</span>
                                <span className="text-white font-medium">{demoConfig.cpu} Cores</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Storage:</span>
                                <span className="text-white font-medium">{demoConfig.storage}GB NVMe</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Players:</span>
                                <span className="text-white font-medium">{demoConfig.players}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Location:</span>
                                <span className="text-white font-medium">🇮🇳 Mumbai, India</span>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                            <div className="flex justify-between text-xl font-bold text-white">
                                <span>Total Amount:</span>
                                <span className="text-primary-400">{formatCurrency(total)}</span>
                            </div>
                            <p className="text-sm text-gray-400 mt-1">Including 18% GST</p>
                        </div>
                    </div>

                    {/* Payment Testing */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <i className="fas fa-credit-card text-green-400" />
                            Payment Testing
                        </h2>

                        <div className="space-y-4 mb-6">
                            <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                                <h3 className="font-semibold text-blue-400 mb-2">Test Credentials</h3>
                                <div className="text-sm text-blue-300 space-y-1">
                                    <p>App ID: {process.env.NEXT_PUBLIC_CASHFREE_APP_ID || 'TEST10813038e9f9e52b3bc5bd1e232183031801'}</p>
                                    <p>Environment: Sandbox</p>
                                    <p>Mode: Testing</p>
                                </div>
                            </div>

                            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
                                <h3 className="font-semibold text-yellow-400 mb-2">Test Payment Methods</h3>
                                <div className="text-sm text-yellow-300 space-y-1">
                                    <p>• UPI: Use any test UPI ID</p>
                                    <p>• Cards: Use Cashfree test card numbers</p>
                                    <p>• Net Banking: Select any test bank</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Button
                                variant="outline"
                                onClick={handleTestSDK}
                                loading={isProcessing}
                                className="w-full"
                            >
                                <i className="fas fa-download mr-2" />
                                Test SDK Loading
                            </Button>

                            <Button
                                variant="primary"
                                onClick={handleTestPayment}
                                loading={isProcessing}
                                className="w-full"
                            >
                                <i className="fas fa-credit-card mr-2" />
                                Test Payment Flow
                            </Button>
                        </div>

                        {/* Result Display */}
                        {result && (
                            <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl">
                                <h4 className="font-semibold text-white mb-2">Result:</h4>
                                <p className="text-sm text-gray-300 font-mono">{result}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Integration Info */}
                <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                        <i className="fas fa-info-circle text-accent-400" />
                        Integration Details
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Features Implemented</h3>
                            <div className="space-y-2 text-sm text-gray-300">
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>Cashfree SDK Integration</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>Order Creation & Management</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>Payment Status Polling</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>Server Auto-Creation on Success</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>Error Handling & Retry Logic</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check text-green-400" />
                                    <span>GST Calculation (18%)</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-white mb-4">Payment Flow</h3>
                            <div className="space-y-2 text-sm text-gray-300">
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">1</span>
                                    <span>User configures server specs</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">2</span>
                                    <span>Order created with Cashfree</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">3</span>
                                    <span>User redirected to payment page</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">4</span>
                                    <span>Payment processed by Cashfree</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">5</span>
                                    <span>Server created automatically</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-xs">6</span>
                                    <span>User redirected to dashboard</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}