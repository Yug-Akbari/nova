'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { paymentManager } from '@/utils/payment';
import Button from '@/components/ui/Button';
import { cn } from '@/utils/cn';

export default function PaymentSuccessPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [status, setStatus] = useState<'checking' | 'success' | 'failed' | 'timeout'>('checking');
    const [serverId, setServerId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const orderId = searchParams.get('orderId');

    useEffect(() => {
        if (!orderId) {
            setStatus('failed');
            setError('No order ID provided');
            return;
        }

        // Poll payment status
        const checkPayment = async () => {
            try {
                console.log('🔍 Checking payment for order:', orderId);

                // First, debug the payment to see what's happening
                const debugInfo = await paymentManager.debugPayment(orderId);
                console.log('🐛 Debug info:', debugInfo);

                const result = await paymentManager.pollPaymentStatus(orderId, 30, 2000);

                if (result.success && result.serverId) {
                    setStatus('success');
                    setServerId(result.serverId);
                } else if (result.error) {
                    setStatus('failed');
                    setError(`${result.error}\n\nDebug info: ${JSON.stringify(debugInfo, null, 2)}`);
                } else {
                    setStatus('timeout');
                }
            } catch (error) {
                setStatus('failed');
                setError(error instanceof Error ? error.message : 'Payment verification failed');
            }
        };

        checkPayment();
    }, [orderId]);

    const handleGoToDashboard = () => {
        router.push('/dashboard');
    };

    const handleGoHome = () => {
        router.push('/');
    };

    const handleRetry = () => {
        if (orderId) {
            setStatus('checking');
            setError(null);

            // Retry payment check
            const checkPayment = async () => {
                try {
                    const result = await paymentManager.confirmPayment(orderId);

                    if (result.success && result.serverId) {
                        setStatus('success');
                        setServerId(result.serverId);
                    } else {
                        setStatus('failed');
                        setError(result.error || 'Payment verification failed');
                    }
                } catch (error) {
                    setStatus('failed');
                    setError(error instanceof Error ? error.message : 'Payment verification failed');
                }
            };

            checkPayment();
        }
    };

    return (
        <div className="min-h-screen bg-dark-950 flex items-center justify-center px-6">
            <div className="max-w-md w-full">
                {/* Checking Status */}
                {status === 'checking' && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                            <i className="fas fa-spinner fa-spin text-white text-2xl" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-4">Verifying Payment</h1>
                        <p className="text-gray-400 mb-6">
                            Please wait while we confirm your payment and set up your server...
                        </p>
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                    </div>
                )}

                {/* Success Status */}
                {status === 'success' && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                            <i className="fas fa-check text-white text-2xl" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-4">Payment Successful!</h1>
                        <p className="text-gray-400 mb-6">
                            Your Minecraft server has been created successfully and is ready to use.
                        </p>

                        {serverId && (
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Server ID:</span>
                                    <span className="text-white font-mono text-sm">{serverId}</span>
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <Button
                                variant="primary"
                                onClick={handleGoToDashboard}
                                className="w-full"
                            >
                                <i className="fas fa-tachometer-alt mr-2" />
                                Go to Dashboard
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleGoHome}
                                className="w-full"
                            >
                                <i className="fas fa-home mr-2" />
                                Back to Home
                            </Button>
                        </div>
                    </div>
                )}

                {/* Failed Status */}
                {status === 'failed' && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-times text-white text-2xl" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-4">Payment Failed</h1>
                        <p className="text-gray-400 mb-4">
                            We couldn't verify your payment. This might be due to:
                        </p>

                        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-left">
                            <ul className="text-red-300 text-sm space-y-1">
                                <li>• Payment was cancelled or declined</li>
                                <li>• Network connectivity issues</li>
                                <li>• Server processing delays</li>
                            </ul>
                            {error && (
                                <div className="mt-3 pt-3 border-t border-red-500/20">
                                    <p className="text-red-400 text-sm font-medium">Error: {error}</p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-3">
                            <Button
                                variant="primary"
                                onClick={handleRetry}
                                className="w-full"
                            >
                                <i className="fas fa-redo mr-2" />
                                Retry Verification
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleGoHome}
                                className="w-full"
                            >
                                <i className="fas fa-home mr-2" />
                                Back to Home
                            </Button>
                        </div>
                    </div>
                )}

                {/* Timeout Status */}
                {status === 'timeout' && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-clock text-white text-2xl" />
                        </div>
                        <h1 className="text-2xl font-bold text-white mb-4">Verification Timeout</h1>
                        <p className="text-gray-400 mb-6">
                            Payment verification is taking longer than expected. Your payment may still be processing.
                        </p>

                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-6">
                            <p className="text-yellow-300 text-sm">
                                If your payment was successful, your server will be created automatically.
                                You can check your dashboard or contact support if needed.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <Button
                                variant="primary"
                                onClick={handleRetry}
                                className="w-full"
                            >
                                <i className="fas fa-redo mr-2" />
                                Check Again
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleGoToDashboard}
                                className="w-full"
                            >
                                <i className="fas fa-tachometer-alt mr-2" />
                                Go to Dashboard
                            </Button>
                        </div>
                    </div>
                )}

                {/* Order Info */}
                {orderId && (
                    <div className="mt-8 pt-6 border-t border-white/10">
                        <div className="text-center">
                            <p className="text-gray-500 text-sm">Order ID: {orderId}</p>
                            <p className="text-gray-500 text-xs mt-1">
                                Keep this for your records
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}