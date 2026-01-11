'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

const LoginPage: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const redirect = searchParams.get('redirect') || '/dashboard';

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        try {
            const result = await login(formData.email, formData.password);

            if (result.success) {
                router.push(redirect);
            } else {
                setErrors({ general: result.error || 'Login failed' });
            }
        } catch (error) {
            setErrors({ general: 'An unexpected error occurred' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your Nova Nodes account"
        >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* General Error */}
                {errors.general && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-lg sm:rounded-xl p-3 sm:p-4">
                        <div className="flex items-center gap-2 text-red-400">
                            <i className="fas fa-exclamation-triangle text-sm" />
                            <span className="text-sm">{errors.general}</span>
                        </div>
                    </div>
                )}

                {/* Email Field */}
                <Input
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    error={errors.email}
                    icon={<i className="fas fa-envelope" />}
                    disabled={isLoading}
                />

                {/* Password Field */}
                <Input
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    error={errors.password}
                    icon={<i className="fas fa-lock" />}
                    disabled={isLoading}
                />

                {/* Forgot Password Link */}
                <div className="text-right">
                    <Link
                        href="/forgot-password"
                        className="text-sm text-primary-400 hover:text-primary-300 transition-colors touch-manipulation"
                    >
                        Forgot your password?
                    </Link>
                </div>

                {/* Submit Button */}
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isLoading}
                    className="w-full touch-manipulation"
                >
                    <i className="fas fa-sign-in-alt" />
                    Sign In
                </Button>

                {/* Divider */}
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-dark-950 text-gray-400">Or continue with</span>
                    </div>
                </div>

                {/* Social Login Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={isLoading}
                        className="w-full touch-manipulation"
                    >
                        <i className="fab fa-google" />
                        Google
                    </Button>
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={isLoading}
                        className="w-full touch-manipulation"
                    >
                        <i className="fab fa-discord" />
                        Discord
                    </Button>
                </div>

                {/* Register Link */}
                <div className="text-center">
                    <p className="text-gray-400 text-sm">
                        Don't have an account?{' '}
                        <Link
                            href="/register"
                            className="text-primary-400 hover:text-primary-300 font-medium transition-colors touch-manipulation"
                        >
                            Create one now
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
};

export default LoginPage;