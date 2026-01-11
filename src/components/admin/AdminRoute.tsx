'use client';

import { useAuth } from '@/hooks/useAuth';
import { isAdminUser } from '@/utils/adminCheck';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface AdminRouteProps {
  children: React.ReactNode;
  fallbackPath?: string;
}

export default function AdminRoute({ children, fallbackPath = '/' }: AdminRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Debug logging
  console.log('AdminRoute - Auth state:', { 
    isLoading, 
    isAuthenticated, 
    user: user ? { email: user.email, role: user.role, isAdmin: user.isAdmin } : null,
    isAdminUser: user ? isAdminUser(user) : false
  });

  useEffect(() => {
    // If not loading and not authenticated, redirect to login
    if (!isLoading && !isAuthenticated) {
      console.log('AdminRoute - Redirecting to login (not authenticated)');
      router.push('/login?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }

    // If authenticated but not admin, redirect to fallback
    if (!isLoading && isAuthenticated && !isAdminUser(user)) {
      console.log('AdminRoute - Redirecting to fallback (not admin)', { user, isAdminResult: isAdminUser(user) });
      router.push(fallbackPath);
      return;
    }
  }, [isAuthenticated, isLoading, user, router, fallbackPath]);

  // Show loading while checking authentication
  if (isLoading) {
    console.log('AdminRoute - Showing loading screen');
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-white mb-2">Verifying Access</h3>
          <p className="text-gray-400">Checking admin permissions...</p>
        </div>
      </div>
    );
  }

  // Show access denied if not authenticated
  if (!isAuthenticated) {
    console.log('AdminRoute - Showing not authenticated screen');
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-xl shadow-xl text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-lock text-red-400 text-2xl" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-4">Authentication Required</h2>
          <p className="text-gray-300 mb-6">You need to be logged in to access this page.</p>
          <button
            onClick={() => router.push('/login')}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Show access denied if not admin
  if (!isAdminUser(user)) {
    console.log('AdminRoute - Showing access denied screen');
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-8 rounded-xl shadow-xl text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-shield-alt text-red-400 text-2xl" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-4">Access Denied</h2>
          <p className="text-gray-300 mb-6">You don't have permission to access the admin panel.</p>
          <div className="space-y-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="block w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
            >
              Go to Dashboard
            </button>
            <button
              onClick={() => router.push('/')}
              className="block w-full px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-all duration-300"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render admin content if all checks pass
  console.log('AdminRoute - Rendering admin content');
  return <>{children}</>;
}