'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/AuthLayout';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

const RegisterPage: React.FC = () => {
    const router = useRouter();
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        acceptTerms: false,
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        } else if (formData.fullName.trim().length < 2) {
            newErrors.fullName = 'Full name must be at least 2 characters';
        }

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'You must accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);

        try {
            const result = await register(formData.email, formData.password, formData.fullName);

            if (result.success) {
                router.push('/dashboard');
            } else {
                setErrors({ general: result.error || 'Registration failed' });
            }
        } catch (error) {
            setErrors({ general: 'An unexpected error occurred' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join Nova Nodes and deploy servers in seconds"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* General Error */}
                {errors.general && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-red-400">
                            <i className="fas fa-exclamation-triangle" />
                            <span className="text-sm">{errors.general}</span>
                        </div>
                    </div>
                )}

                {/* Full Name Field */}
                <Input
                    name="fullName"
                    type="text"
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    error={errors.fullName}
                    icon={<i className="fas fa-user" />}
                    disabled={isLoading}
                />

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
                    placeholder="Create a password (min. 6 characters)"
                    value={formData.password}
                    onChange={handleInputChange}
                    error={errors.password}
                    icon={<i className="fas fa-lock" />}
                    disabled={isLoading}
                />

                {/* Confirm Password Field */}
                <Input
                    name="confirmPassword"
                    type="password"
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    error={errors.confirmPassword}
                    icon={<i className="fas fa-lock" />}
                    disabled={isLoading}
                />

                {/* Terms and Conditions */}
                <div className="space-y-2">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            name="acceptTerms"
                            checked={formData.acceptTerms}
                            onChange={handleInputChange}
                            disabled={isLoading}
                            className="mt-1 w-4 h-4 text-primary-500 bg-white/5 border-white/20 rounded focus:ring-primary-500 focus:ring-2"
                        />
                        <span className="text-sm text-gray-300">
                            I agree to the{' '}
                            <Link href="/terms" className="text-primary-400 hover:text-primary-300">
                                Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link href="/privacy" className="text-primary-400 hover:text-primary-300">
                                Privacy Policy
                            </Link>
                        </span>
                    </label>
                    {errors.acceptTerms && (
                        <p className="text-sm text-red-400 flex items-center gap-1">
                            <i className="fas fa-exclamation-circle text-xs" />
                            {errors.acceptTerms}
                        </p>
                    )}
                </div>

                {/* Submit Button */}
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isLoading}
                    className="w-full"
                >
                    <i className="fas fa-user-plus" />
                    Create Account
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
                <div className="grid grid-cols-2 gap-4">
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={isLoading}
                        className="w-full"
                    >
                        <i className="fab fa-google" />
                        Google
                    </Button>
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={isLoading}
                        className="w-full"
                    >
                        <i className="fab fa-discord" />
                        Discord
                    </Button>
                </div>

                {/* Login Link */}
                <div className="text-center">
                    <p className="text-gray-400">
                        Already have an account?{' '}
                        <Link
                            href="/login"
                            className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
                        >
                            Sign in here
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
};

export default RegisterPage;