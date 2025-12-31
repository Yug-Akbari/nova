'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';

export default function TestPaymentPage() {
    const [testResults, setTestResults] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    const runPaymentSystemTest = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/test-payment-system');
            const data = await response.json();
            setTestResults(data);
        } catch (error) {
            setTestResults({
                success: false,
                error: error instanceof Error ? error.message : 'Test failed'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const testOrderCreation = async () => {
        setIsLoading(true);
        try {
            // First login with test credentials
            const loginResponse = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: 'test@example.com',
                    password: 'password'
                })
            });

            const loginData = await loginResponse.json();
            console.log('Login result:', loginData);

            if (!loginData.success) {
                // Try to register if login fails
                const registerResponse = await fetch('/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        email: 'test@example.com',
                        password: 'password',
                        fullName: 'Test User'
                    })
                });

                const registerData = await registerResponse.json();
                console.log('Register result:', registerData);

                if (!registerData.success) {
                    throw new Error('Failed to login or register test user');
                }
            }

            // Now try to create an order
            const token = loginData.idToken || (await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: 'test@example.com',
                    password: 'password'
                })
            }).then(r => r.json())).idToken;

            const orderResponse = await fetch('/api/create-order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    planId: 'starter',
                    amount: 299,
                    type: 'purchase'
                })
            });

            const orderData = await orderResponse.json();
            console.log('Order creation result:', orderData);

            setTestResults({
                success: true,
                orderCreation: orderData,
                message: 'Order creation test completed'
            });

        } catch (error) {
            setTestResults({
                success: false,
                error: error instanceof Error ? error.message : 'Order creation test failed'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 py-12">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-4">
                        Payment System <span className="gradient-text">Diagnostics</span>
                    </h1>
                    <p className="text-gray-400 text-lg">
                        Debug and test the payment system components
                    </p>
                </div>

                <div className="grid gap-6">
                    {/* Test Controls */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Test Controls</h2>

                        <div className="space-y-4">
                            <Button
                                variant="primary"
                                onClick={runPaymentSystemTest}
                                loading={isLoading}
                                className="w-full"
                            >
                                <i className="fas fa-cog mr-2" />
                                Test Payment System Configuration
                            </Button>

                            <Button
                                variant="outline"
                                onClick={testOrderCreation}
                                loading={isLoading}
                                className="w-full"
                            >
                                <i className="fas fa-shopping-cart mr-2" />
                                Test Order Creation Flow
                            </Button>
                        </div>
                    </div>

                    {/* Test Results */}
                    {testResults && (
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-white mb-6">Test Results</h2>

                            <div className="bg-dark-900 rounded-xl p-4 overflow-auto">
                                <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                                    {JSON.stringify(testResults, null, 2)}
                                </pre>
                            </div>
                        </div>
                    )}

                    {/* Troubleshooting Guide */}
                    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h2 className="text-2xl font-bold text-white mb-6">Troubleshooting Guide</h2>

                        <div className="space-y-4 text-gray-300">
                            <div>
                                <h3 className="font-semibold text-white mb-2">Common Issues:</h3>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-400">•</span>
                                        <span><strong>Invalid plan:</strong> Check if plan ID exists in plans.json</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-400">•</span>
                                        <span><strong>Payment confirmation failed:</strong> Check Cashfree credentials and network</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-400">•</span>
                                        <span><strong>Order not found:</strong> Check if order was created successfully</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-red-400">•</span>
                                        <span><strong>Authentication failed:</strong> Check if user is logged in</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="font-semibold text-white mb-2">Debug Steps:</h3>
                                <ol className="space-y-2 text-sm">
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-400">1.</span>
                                        <span>Run system configuration test</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-400">2.</span>
                                        <span>Test order creation with valid plan ID</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-400">3.</span>
                                        <span>Check browser console for detailed error logs</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-400">4.</span>
                                        <span>Verify Cashfree sandbox credentials</span>
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}