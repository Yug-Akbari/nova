import { User } from '@/types';

// Admin emails list - this should match data/admins.json
const ADMIN_EMAILS = [
  'admin@novanodes.com',
  'support@novanodes.com',
  'shivdiomond@gmail.com',
  'ekamsinghgaba@gmail.com',
  'akbariyug@gmail.com',
  'riddhishtripathi86@gmail.com'
];

// Strict admin check - only checks actual admin properties
export const isAdmin = (user: User | null): boolean => {
  if (!user) return false;

  return (
    user.role === 'admin' ||
    user.isAdmin === true ||
    (user.permissions?.includes('admin') || false) ||
    (user.permissions?.includes('tickets:manage') || false) ||
    (user.permissions?.includes('invoices:manage') || false)
  );
};

// Development admin check - includes email-based check for development
export const isAdminDev = (user: User | null): boolean => {
  if (!user) return false;

  // In development, also allow email-based admin check
  const isDevelopment = process.env.NODE_ENV === 'development';
  if (isDevelopment) {
    return (
      isAdmin(user) ||
      (user.email?.includes('admin') || false) ||
      (user.email?.toLowerCase().includes('admin') || false)
    );
  }

  return isAdmin(user);
};

// Check if email is in admin list
export const isAdminEmail = (email: string): boolean => {
  return ADMIN_EMAILS.includes(email.toLowerCase());
};

// Fetch admin emails from server
export const fetchAdminEmails = async (): Promise<string[]> => {
  try {
    const response = await fetch('/api/admin/emails');
    if (response.ok) {
      const data = await response.json();
      return data.adminEmails || ADMIN_EMAILS;
    }
  } catch (error) {
    console.warn('Failed to fetch admin emails from server:', error);
  }
  return ADMIN_EMAILS;
};

// Combined admin check with email whitelist
export const isAdminUser = (user: User | null): boolean => {
  if (!user) return false;

  console.log('🔍 Admin Check Debug:', {
    email: user.email,
    role: user.role,
    isAdmin: user.isAdmin,
    permissions: user.permissions
  });

  // Primary check: JWT token data (most reliable)
  if (user.isAdmin === true || user.role === 'admin') {
    console.log('✅ Admin status confirmed from JWT token');
    return true;
  }

  // Secondary check: permissions
  if (user.permissions && (
    user.permissions.includes('admin') ||
    user.permissions.includes('tickets:manage') ||
    user.permissions.includes('invoices:manage')
  )) {
    console.log('✅ Admin status confirmed from permissions');
    return true;
  }

  // Fallback check: email patterns and hardcoded list
  const emailChecks = {
    isAdminEmail: isAdminEmail(user.email),
    hasAdminInEmail: user.email?.includes('admin') || false
  };

  console.log('🔍 Email-based checks:', emailChecks);

  const result = emailChecks.isAdminEmail || emailChecks.hasAdminInEmail;

  if (result) {
    console.log('✅ Admin status confirmed from email checks');
  } else {
    console.log('❌ No admin access found');
  }

  return result;
};