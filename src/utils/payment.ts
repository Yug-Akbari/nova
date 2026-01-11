import { apiClient } from './api';
import { ServerConfig } from '@/types';
import { PlanMatcher } from './plans';

export interface PaymentOrder {
    orderId: string;
    payment_session_id: string;
    order_id: string;
}

export interface PaymentResult {
    success: boolean;
    orderId?: string;
    serverId?: string;
    error?: string;
    status?: string;
}

export class PaymentManager {
    private static instance: PaymentManager;
    private cashfreeLoaded = false;
    private loadingPromise: Promise<void> | null = null;

    static getInstance(): PaymentManager {
        if (!PaymentManager.instance) {
            PaymentManager.instance = new PaymentManager();
        }
        return PaymentManager.instance;
    }

    /**
     * Load Cashfree SDK
     */
    async loadCashfreeSDK(): Promise<void> {
        if (this.cashfreeLoaded) return;

        if (this.loadingPromise) {
            return this.loadingPromise;
        }

        this.loadingPromise = new Promise((resolve, reject) => {
            // Check if already loaded
            if (typeof (window as any).Cashfree !== 'undefined') {
                this.cashfreeLoaded = true;
                resolve();
                return;
            }

            // Create script element
            const script = document.createElement('script');
            script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
            script.async = true;

            script.onload = () => {
                this.cashfreeLoaded = true;
                console.log('✅ Cashfree SDK loaded successfully');
                resolve();
            };

            script.onerror = () => {
                console.error('❌ Failed to load Cashfree SDK');
                reject(new Error('Failed to load Cashfree SDK'));
            };

            document.head.appendChild(script);
        });

        return this.loadingPromise;
    }

    /**
     * Create payment order
     */
    async createOrder(planId: string, amount: number, type: 'purchase' | 'upgrade' = 'purchase', targetServerId?: string): Promise<PaymentOrder> {
        try {
            const response = await apiClient.createOrder(planId, amount, type, targetServerId);

            if (!response.success) {
                throw new Error(response.error || 'Failed to create order');
            }

            return {
                orderId: response.orderId,
                payment_session_id: response.payment_session_id,
                order_id: response.order_id
            };
        } catch (error) {
            console.error('Create order error:', error);
            throw error;
        }
    }

    /**
     * Process payment using Cashfree
     */
    async processPayment(order: PaymentOrder): Promise<PaymentResult> {
        try {
            // Ensure Cashfree SDK is loaded
            await this.loadCashfreeSDK();

            if (typeof (window as any).Cashfree === 'undefined') {
                throw new Error('Cashfree SDK not available');
            }

            const cashfree = new (window as any).Cashfree({
                mode: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox'
            });

            // Create checkout options
            const checkoutOptions = {
                paymentSessionId: order.payment_session_id,
                returnUrl: `${window.location.origin}/payment-success?orderId=${order.orderId}`,
                redirectTarget: '_self'
            };

            console.log('🚀 Initiating Cashfree payment...', checkoutOptions);

            // Start checkout process
            const result = await cashfree.checkout(checkoutOptions);

            if (result.error) {
                throw new Error(result.error.message || 'Payment failed');
            }

            // Payment initiated successfully
            return {
                success: true,
                orderId: order.orderId
            };

        } catch (error) {
            console.error('Payment processing error:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Payment failed'
            };
        }
    }

    /**
     * Debug payment order
     */
    async debugPayment(orderId: string): Promise<any> {
        try {
            const response = await fetch(`/api/debug-payment/${orderId}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Debug payment error:', error);
            return { success: false, error: error instanceof Error ? error.message : 'Debug failed' };
        }
    }

    /**
     * Confirm payment status
     */
    async confirmPayment(orderId: string): Promise<PaymentResult> {
        try {
            console.log('🔍 Confirming payment for order:', orderId);

            const response = await apiClient.confirmPayment(orderId);

            console.log('📋 Payment confirmation response:', response);

            return {
                success: response.success,
                orderId,
                serverId: response.serverId,
                status: response.status,
                error: response.error
            };
        } catch (error) {
            console.error('❌ Payment confirmation error:', error);

            // Provide more specific error messages
            let errorMessage = 'Payment confirmation failed';

            if (error instanceof Error) {
                if (error.message.includes('404')) {
                    errorMessage = 'Order not found - please check your order ID';
                } else if (error.message.includes('401') || error.message.includes('403')) {
                    errorMessage = 'Authentication required - please log in and try again';
                } else if (error.message.includes('500')) {
                    errorMessage = 'Server error - please try again in a few moments';
                } else if (error.message.includes('network') || error.message.includes('fetch')) {
                    errorMessage = 'Network error - please check your connection and try again';
                } else {
                    errorMessage = `Payment confirmation failed: ${error.message}`;
                }
            }

            return {
                success: false,
                error: errorMessage
            };
        }
    }

    /**
     * Poll payment status until completion
     */
    async pollPaymentStatus(orderId: string, maxAttempts: number = 30, interval: number = 2000): Promise<PaymentResult> {
        let attempts = 0;

        return new Promise((resolve) => {
            const poll = async () => {
                attempts++;

                try {
                    const result = await this.confirmPayment(orderId);

                    console.log(`🔄 Poll attempt ${attempts}/${maxAttempts}:`, result);

                    if (result.success && result.serverId) {
                        // Payment completed successfully
                        console.log('✅ Payment completed successfully');
                        resolve(result);
                        return;
                    }

                    // Handle specific error states
                    if (result.status === 'payment_failed') {
                        console.log('❌ Payment was cancelled or declined');
                        resolve({
                            success: false,
                            error: 'Payment was cancelled or declined'
                        });
                        return;
                    }

                    if (result.status === 'payment_confirmed_server_failed') {
                        console.log('⚠️ Payment confirmed but server creation failed');
                        resolve({
                            success: false,
                            error: 'Payment confirmed but server creation failed. Please contact support.',
                            status: result.status
                        });
                        return;
                    }

                    if (result.status === 'user_not_found' || result.status === 'plan_not_found') {
                        console.log('❌ Configuration error');
                        resolve({
                            success: false,
                            error: result.error || 'Configuration error. Please contact support.'
                        });
                        return;
                    }

                    // Handle processing states
                    if (result.status === 'processing' || result.error?.includes('processing')) {
                        console.log('⏳ Payment still processing...');

                        if (attempts >= maxAttempts) {
                            resolve({
                                success: false,
                                error: 'Payment is taking longer than expected. Please check your dashboard or contact support.'
                            });
                            return;
                        }

                        // Continue polling
                        setTimeout(poll, interval);
                        return;
                    }

                    // Handle network errors - retry
                    if (result.error?.includes('Network') || result.error?.includes('connectivity')) {
                        console.log('🌐 Network error, retrying...');

                        if (attempts >= maxAttempts) {
                            resolve({
                                success: false,
                                error: 'Network connectivity issues. Please check your connection and try again.'
                            });
                            return;
                        }

                        // Retry with longer interval for network issues
                        setTimeout(poll, interval * 2);
                        return;
                    }

                    // Handle other errors
                    if (result.error && !result.error.includes('processing')) {
                        console.log('❌ Permanent error:', result.error);
                        resolve(result);
                        return;
                    }

                    if (attempts >= maxAttempts) {
                        // Timeout
                        console.log('⏰ Payment confirmation timeout');
                        resolve({
                            success: false,
                            error: 'Payment confirmation timeout. Please check your dashboard or contact support.'
                        });
                        return;
                    }

                    // Continue polling for unknown states
                    setTimeout(poll, interval);

                } catch (error) {
                    console.error('💥 Poll error:', error);

                    if (attempts >= maxAttempts) {
                        resolve({
                            success: false,
                            error: error instanceof Error ? error.message : 'Payment confirmation failed'
                        });
                        return;
                    }

                    // Retry on error
                    setTimeout(poll, interval);
                }
            };

            poll();
        });
    }

    /**
     * Determine the best matching plan ID based on server configuration
     */
    private determinePlanId(config: ServerConfig): string {
        const bestPlan = PlanMatcher.findBestPlan(config);
        console.log('🎯 Best matching plan:', bestPlan.id, 'for config:', config);

        // Check if configuration exceeds plan limits
        const limits = PlanMatcher.checkPlanLimits(config, bestPlan.id);
        if (!limits.withinLimits) {
            console.warn('⚠️ Configuration exceeds plan limits:', limits.exceededLimits);

            // Get upgrade recommendations
            const recommendations = PlanMatcher.getUpgradeRecommendations(config);
            if (recommendations.recommendedPlan) {
                console.log('💡 Recommended upgrade to:', recommendations.recommendedPlan.id);
                return recommendations.recommendedPlan.id;
            }
        }

        return bestPlan.id;
    }

    /**
     * Complete payment flow
     */
    async completePayment(config: ServerConfig, amount: number, type: 'purchase' | 'upgrade' = 'purchase', targetServerId?: string): Promise<PaymentResult> {
        try {
            // Step 1: Determine appropriate plan ID
            const planId = this.determinePlanId(config);
            console.log('📝 Using plan ID:', planId, 'for config:', config);

            // Step 2: Create order
            console.log('📝 Creating payment order...');
            const order = await this.createOrder(planId, amount, type, targetServerId);

            // Step 3: Process payment
            console.log('💳 Processing payment...');
            const paymentResult = await this.processPayment(order);

            if (!paymentResult.success) {
                return paymentResult;
            }

            // Step 4: Confirm payment (will be handled by redirect)
            return {
                success: true,
                orderId: order.orderId
            };

        } catch (error) {
            console.error('Complete payment error:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Payment failed'
            };
        }
    }
}

// Export singleton instance
export const paymentManager = PaymentManager.getInstance();

// Utility functions
export const formatCurrency = (amount: number, currency: string = 'INR'): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
};

export const calculateTax = (amount: number, taxRate: number = 0.18): number => {
    return Math.round(amount * taxRate);
};

export const calculateTotal = (amount: number, taxRate: number = 0.18): number => {
    return amount + calculateTax(amount, taxRate);
};