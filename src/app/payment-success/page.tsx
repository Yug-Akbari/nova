'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import PageWrapper from '@/components/ui/PageWrapper';
import { apiClient } from '@/utils/api';

const PaymentSuccessPage = () => {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');
    const orderType = searchParams.get('type'); // 'renewal' or undefined for new server

    const [status, setStatus] = useState<'checking' | 'success' | 'failed' | 'processing'>('checking');
    const [serverInfo, setServerInfo] = useState<any>(null);
    const [renewalInfo, setRenewalInfo] = useState<any>(null);
    const [error, setError] = useState<string>('');
    const [checkCount, setCheckCount] = useState(0);

    const maxChecks = 30; // Check for 5 minutes
    const isRenewal = orderType === 'renewal';

    const checkPaymentStatus = async () => {
        if (!orderId) {
            setError('No order ID found');
            setStatus('failed');
            return;
        }

        try {
            // Use different endpoint for renewal orders
            const endpoint = isRenewal
                ? `/api/confirm-renewal?orderId=${orderId}`
                : `/api/confirm-payment?orderId=${orderId}`;

            const token = localStorage.getItem('token');
            const response = await fetch(endpoint, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });
            const data = await response.json();

            if (isRenewal) {
                // Handle renewal response
                if (data.success) {
                    setStatus('success');
                    setRenewalInfo(data.renewal || data);
                } else {
                    setStatus('failed');
                    setError(data.error || 'Renewal verification failed');
                }
            } else {
                // Handle new server response
                if (data.success && data.serverId) {
                    setStatus('success');
                    setServerInfo({
                        serverId: data.serverId,
                        orderId: orderId
                    });
                } else if (data.status === 'processing') {
                    setStatus('processing');

                    if (checkCount < maxChecks) {
                        setTimeout(() => {
                            setCheckCount(prev => prev + 1);
                            checkPaymentStatus();
                        }, 10000);
                    }
                } else if (data.status === 'payment_confirmed_server_failed') {
                    setStatus('failed');
                    setError('Payment confirmed, but server creation failed. Please contact support.');
                } else {
                    setStatus('failed');
                    setError(data.error || 'Unknown error occurred');
                }
            }
        } catch (error) {
            console.error('Error checking payment status:', error);
            setError('Error checking status. Please try again.');
            setStatus('failed');
        }
    };

    useEffect(() => {
        if (orderId) {
            // Start checking after 2 seconds
            setTimeout(checkPaymentStatus, 2000);

            // Auto-refresh every 15 seconds for the first few minutes
            const interval = setInterval(() => {
                if (checkCount < 20 && status === 'checking') {
                    checkPaymentStatus();
                }
            }, 15000);

            return () => clearInterval(interval);
        } else {
            setError('No order ID provided');
            setStatus('failed');
        }
    }, [orderId]);

    const getStatusIcon = () => {
        switch (status) {
            case 'success':
                return <i className="fas fa-check text-green-600 text-4xl" />;
            case 'failed':
                return <i className="fas fa-exclamation-triangle text-red-600 text-4xl" />;
            case 'processing':
                return <i className="fas fa-cog fa-spin text-blue-600 text-4xl" />;
            default:
                return <i className="fas fa-spinner fa-spin text-blue-600 text-4xl" />;
        }
    };

    const getStatusMessage = () => {
        switch (status) {
            case 'success':
                return isRenewal ? {
                    title: 'Renewal Successful!',
                    message: 'Your server has been renewed for another 30 days.',
                    color: 'text-green-600'
                } : {
                    title: 'Payment Successful!',
                    message: 'Your bot hosting server has been created successfully.',
                    color: 'text-green-600'
                };
            case 'failed':
                return {
                    title: isRenewal ? 'Renewal Failed' : 'Server Creation Failed',
                    message: error || 'There was an issue processing your request.',
                    color: 'text-red-600'
                };
            case 'processing':
                return {
                    title: isRenewal ? 'Processing Renewal...' : 'Creating Your Server...',
                    message: isRenewal ? 'Please wait while we process your renewal.' : 'Payment confirmed. Your bot server is being created.',
                    color: 'text-blue-600'
                };
            default:
                return {
                    title: 'Processing Payment...',
                    message: 'Please wait while we confirm your payment.',
                    color: 'text-blue-600'
                };
        }
    };

    const statusInfo = getStatusMessage();

    return (
        <PageWrapper currentPage="payment-success" showNavigation={false}>
            <div className="min-h-screen flex items-center justify-center py-20">
                <div className="max-w-md w-full mx-4">
                    <div className="glass glass-hover rounded-xl p-8 text-center">
                        {/* Status Icon */}
                        <div className="mb-6">
                            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                                {getStatusIcon()}
                            </div>
                        </div>

                        {/* Status Message */}
                        <h1 className={`text-2xl font-bold mb-4 font-display ${statusInfo.color}`}>
                            {statusInfo.title}
                        </h1>
                        <p className="text-gray-400 mb-6">
                            {statusInfo.message}
                        </p>

                        {/* Order Details */}
                        {orderId && (
                            <div className="bg-white/5 rounded-lg p-4 mb-6">
                                <div className="text-sm text-gray-500 mb-2">Order ID</div>
                                <div className="font-mono text-sm text-gray-300">{orderId}</div>
                                {serverInfo?.serverId && (
                                    <>
                                        <div className="text-sm text-gray-500 mb-2 mt-3">Server ID</div>
                                        <div className="font-mono text-sm text-green-400">{serverInfo.serverId}</div>
                                    </>
                                )}
                                {renewalInfo && (
                                    <>
                                        <div className="text-sm text-gray-500 mb-2 mt-3">Server ID</div>
                                        <div className="font-mono text-sm text-green-400">{renewalInfo.serverId}</div>
                                        {renewalInfo.expiresAt && (
                                            <>
                                                <div className="text-sm text-gray-500 mb-2 mt-3">New Expiry Date</div>
                                                <div className="font-mono text-sm text-green-400">
                                                    {new Date(renewalInfo.expiresAt).toLocaleDateString('en-US', {
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </div>
                                            </>
                                        )}
                                        {renewalInfo.daysRemaining && (
                                            <>
                                                <div className="text-sm text-gray-500 mb-2 mt-3">Days Remaining</div>
                                                <div className="font-mono text-sm text-green-400">{renewalInfo.daysRemaining} days</div>
                                            </>
                                        )}
                                    </>
                                )}
                            </div>
                        )}

                        {/* Progress Indicator */}
                        {status === 'processing' && (
                            <div className="mb-6">
                                <div className="flex items-center justify-center space-x-2 text-blue-400">
                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
                                    <span className="text-sm">Creating your bot server...</span>
                                </div>
                                <div className="mt-2 text-xs text-gray-500">
                                    This usually takes 1-2 minutes
                                </div>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="space-y-3">
                            {status === 'checking' || status === 'processing' ? (
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="w-full"
                                    onClick={checkPaymentStatus}
                                >
                                    <i className="fas fa-sync-alt mr-2" />
                                    Check Status
                                </Button>
                            ) : status === 'success' ? (
                                <>
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        className="w-full"
                                        onClick={() => window.open('https://portal.novanodes.space', '_blank')}
                                    >
                                        <i className="fas fa-server mr-2" />
                                        Access Your Server
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        size="lg"
                                        className="w-full"
                                        onClick={() => window.location.href = '/dashboard'}
                                    >
                                        <i className="fas fa-tachometer-alt mr-2" />
                                        Go to Dashboard
                                    </Button>
                                </>
                            ) : (
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="w-full"
                                    onClick={() => window.location.href = '/bot'}
                                >
                                    <i className="fas fa-arrow-left mr-2" />
                                    Back to Bot Hosting
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-6 text-center text-sm text-gray-500">
                        {status === 'success' ? (
                            isRenewal ? (
                                <>
                                    <p>Your server subscription has been extended!</p>
                                    <p>You can continue using your server without interruption.</p>
                                </>
                            ) : (
                                <>
                                    <p>Your bot server is ready to use!</p>
                                    <p>Access it through the Pterodactyl panel to start deploying your bot.</p>
                                </>
                            )
                        ) : status === 'processing' ? (
                            <>
                                <p>{isRenewal ? 'Processing your renewal...' : 'Server creation typically takes 1-2 minutes.'}</p>
                                <p>You'll be able to access your bot server through the Pterodactyl panel.</p>
                            </>
                        ) : status === 'failed' ? (
                            <>
                                <p>If you continue to experience issues, please contact our support team.</p>
                                <p>Your payment has been processed successfully.</p>
                            </>
                        ) : null}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default PaymentSuccessPage;