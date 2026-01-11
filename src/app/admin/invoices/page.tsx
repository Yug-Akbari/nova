'use client';

import { useState } from 'react';
import { useInvoices, useInvoiceStats } from '@/hooks/useInvoices';
import { useAuth } from '@/hooks/useAuth';
import { isAdminUser } from '@/utils/adminCheck';
import AdminNavigation from '@/components/admin/AdminNavigation';
import AdminRoute from '@/components/admin/AdminRoute';
import { Invoice } from '@/types/invoice';
import { formatDistanceToNow } from 'date-fns';

export default function AdminInvoicesPage() {
  const { user } = useAuth();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Replace 'default-client' with actual client ID from your system
  const clientId = 'default-client';
  
  const {
    invoices,
    loading,
    error,
    updateInvoice,
    deleteInvoice
  } = useInvoices(clientId, undefined, true);

  const { stats, loading: statsLoading } = useInvoiceStats(clientId);

  // Filter invoices
  const filteredInvoices = invoices.filter(invoice => {
    const statusMatch = statusFilter === 'all' || invoice.status === statusFilter;
    const serviceMatch = serviceFilter === 'all' || invoice.serviceType === serviceFilter;
    const searchMatch = searchTerm === '' || 
      invoice.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.invoiceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (invoice.planName && invoice.planName.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return statusMatch && serviceMatch && searchMatch;
  });

  const handleInvoiceClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
  };

  const handleUpdateStatus = async (invoiceId: string, status: string) => {
    try {
      await updateInvoice(invoiceId, { 
        status: status as any,
        paidAt: status === 'completed' ? Date.now() : undefined
      });
    } catch (error) {
      console.error('Failed to update invoice status:', error);
      alert('Failed to update invoice status');
    }
  };

  const handleUpdateServerStatus = async (invoiceId: string, serverStatus: string) => {
    try {
      await updateInvoice(invoiceId, { 
        serverCreationStatus: serverStatus as any,
        serverCreatedAt: serverStatus === 'completed' ? Date.now() : undefined
      });
    } catch (error) {
      console.error('Failed to update server status:', error);
      alert('Failed to update server status');
    }
  };

  const handleDeleteInvoice = async (invoiceId: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this invoice? This action cannot be undone.');
    if (confirmed) {
      try {
        await deleteInvoice(invoiceId);
        setSelectedInvoice(null);
        alert('Invoice deleted successfully');
      } catch (error) {
        console.error('Failed to delete invoice:', error);
        alert('Failed to delete invoice');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 border border-green-500/30 text-green-300';
      case 'pending': return 'bg-yellow-500/20 border border-yellow-500/30 text-yellow-300';
      case 'failed': return 'bg-red-500/20 border border-red-500/30 text-red-300';
      case 'cancelled': return 'bg-gray-500/20 border border-gray-500/30 text-gray-300';
      case 'refunded': return 'bg-purple-500/20 border border-purple-500/30 text-purple-300';
      default: return 'bg-gray-500/20 border border-gray-500/30 text-gray-300';
    }
  };

  const getServerStatusColor = (status?: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 border border-green-500/30 text-green-300';
      case 'creating': return 'bg-blue-500/20 border border-blue-500/30 text-blue-300';
      case 'pending': return 'bg-yellow-500/20 border border-yellow-500/30 text-yellow-300';
      case 'failed': return 'bg-red-500/20 border border-red-500/30 text-red-300';
      default: return 'bg-gray-500/20 border border-gray-500/30 text-gray-300';
    }
  };

  const formatCurrency = (amount: number, currency: string = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency
    }).format(amount);
  };

  // Check if user is admin
  const isAdmin = isAdminUser(user);

  if (error) {
    return (
      <AdminRoute>
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-red-500/30 p-8 rounded-xl shadow-xl">
            <h2 className="text-xl font-semibold text-red-400 mb-4">Error</h2>
            <p className="text-red-300">{error}</p>
          </div>
        </div>
      </AdminRoute>
    );
  }

  return (
    <AdminRoute>
      <div className="min-h-screen bg-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }} />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdminNavigation />
        
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <i className="fas fa-file-invoice-dollar text-white text-lg" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Invoice Management</h1>
              <p className="text-gray-400">
                Track payments, server creation, and billing information.
              </p>
            </div>
          </div>
        </div>

        {selectedInvoice ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="flex items-center text-purple-400 hover:text-purple-300 transition-colors group"
              >
                <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to All Invoices
              </button>
            </div>
            
            {/* Invoice Detail View */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-xl">
              <div className="px-6 py-6 border-b border-slate-700/50">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                      <i className="fas fa-file-invoice text-green-400" />
                      Invoice #{selectedInvoice.invoiceId.slice(-8)}
                    </h2>
                    <div className="grid grid-cols-2 gap-6 text-sm">
                      <div>
                        <p className="text-gray-400">Customer</p>
                        <p className="text-white font-medium">{selectedInvoice.userName}</p>
                        <p className="text-gray-300">{selectedInvoice.userEmail}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Amount</p>
                        <p className="text-white font-bold text-lg">{formatCurrency(selectedInvoice.amount, selectedInvoice.currency)}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Service</p>
                        <p className="text-white font-medium capitalize">{selectedInvoice.serviceType}</p>
                        {selectedInvoice.planName && <p className="text-gray-300">{selectedInvoice.planName}</p>}
                      </div>
                      <div>
                        <p className="text-gray-400">Created</p>
                        <p className="text-white">{new Date(selectedInvoice.createdAt).toLocaleDateString()}</p>
                        <p className="text-gray-300">{formatDistanceToNow(new Date(selectedInvoice.createdAt), { addSuffix: true })}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm ${getStatusColor(selectedInvoice.status)}`}>
                      <i className={`fas ${selectedInvoice.status === 'completed' ? 'fa-check-circle' : selectedInvoice.status === 'failed' ? 'fa-times-circle' : 'fa-clock'} mr-2 text-xs`} />
                      {selectedInvoice.status.charAt(0).toUpperCase() + selectedInvoice.status.slice(1)}
                    </span>
                    {selectedInvoice.serverCreationStatus && (
                      <span className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium backdrop-blur-sm ${getServerStatusColor(selectedInvoice.serverCreationStatus)}`}>
                        <i className={`fas ${selectedInvoice.serverCreationStatus === 'completed' ? 'fa-server' : selectedInvoice.serverCreationStatus === 'failed' ? 'fa-exclamation-triangle' : 'fa-cog'} mr-2 text-xs`} />
                        Server: {selectedInvoice.serverCreationStatus.charAt(0).toUpperCase() + selectedInvoice.serverCreationStatus.slice(1)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Admin Controls */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Payment Status</label>
                      <select
                        value={selectedInvoice.status}
                        onChange={(e) => handleUpdateStatus(selectedInvoice.invoiceId, e.target.value)}
                        className="bg-slate-700/50 border border-slate-600/50 text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="failed">Failed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </div>
                    
                    {selectedInvoice.serverCreationStatus && (
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Server Status</label>
                        <select
                          value={selectedInvoice.serverCreationStatus}
                          onChange={(e) => handleUpdateServerStatus(selectedInvoice.invoiceId, e.target.value)}
                          className="bg-slate-700/50 border border-slate-600/50 text-white rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        >
                          <option value="pending">Pending</option>
                          <option value="creating">Creating</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleDeleteInvoice(selectedInvoice.invoiceId)}
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800 font-medium transition-all duration-300 flex items-center gap-2"
                  >
                    <i className="fas fa-trash-alt" />
                    Delete Invoice
                  </button>
                </div>
              </div>

              {/* Payment Attempts */}
              {selectedInvoice.paymentAttempts.length > 0 && (
                <div className="px-6 py-6">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <i className="fas fa-credit-card text-blue-400" />
                    Payment Attempts ({selectedInvoice.paymentAttempts.length})
                  </h3>
                  <div className="space-y-3">
                    {selectedInvoice.paymentAttempts.map((attempt) => (
                      <div key={attempt.attemptId} className="bg-slate-700/30 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusColor(attempt.status)}`}>
                            {attempt.status.charAt(0).toUpperCase() + attempt.status.slice(1)}
                          </span>
                          <span className="text-sm text-gray-400">
                            {new Date(attempt.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Amount: </span>
                            <span className="text-white">{formatCurrency(attempt.amount)}</span>
                          </div>
                          {attempt.paymentMethod && (
                            <div>
                              <span className="text-gray-400">Method: </span>
                              <span className="text-white">{attempt.paymentMethod}</span>
                            </div>
                          )}
                          {attempt.transactionId && (
                            <div>
                              <span className="text-gray-400">Transaction ID: </span>
                              <span className="text-white font-mono text-xs">{attempt.transactionId}</span>
                            </div>
                          )}
                          {attempt.errorMessage && (
                            <div>
                              <span className="text-gray-400">Error: </span>
                              <span className="text-red-300">{attempt.errorMessage}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Cards */}
            {stats && !statsLoading && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl hover:bg-slate-800/70 transition-all duration-300">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                        <i className="fas fa-dollar-sign text-white text-lg" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-400">Total Revenue</p>
                      <p className="text-3xl font-bold text-white">{formatCurrency(stats.totalRevenue)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl hover:bg-slate-800/70 transition-all duration-300">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                        <i className="fas fa-file-invoice text-white text-lg" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-400">Total Invoices</p>
                      <p className="text-3xl font-bold text-white">{stats.totalInvoices}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl hover:bg-slate-800/70 transition-all duration-300">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <i className="fas fa-clock text-white text-lg" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-400">Pending Amount</p>
                      <p className="text-3xl font-bold text-white">{formatCurrency(stats.pendingAmount)}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl hover:bg-slate-800/70 transition-all duration-300">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                        <i className="fas fa-server text-white text-lg" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-400">Servers Created</p>
                      <p className="text-3xl font-bold text-white">{stats.serverCreationSuccess}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 rounded-xl">
              <div className="flex items-center space-x-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="failed">Failed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Service</label>
                  <select
                    value={serviceFilter}
                    onChange={(e) => setServiceFilter(e.target.value)}
                    className="bg-slate-700/50 border border-slate-600/50 text-white rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="all">All Services</option>
                    <option value="server">Server</option>
                    <option value="upgrade">Upgrade</option>
                    <option value="addon">Addon</option>
                    <option value="subscription">Subscription</option>
                  </select>
                </div>

                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-700/50 border border-slate-600/50 text-white rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Search by email, name, or invoice ID..."
                  />
                </div>
              </div>
            </div>

            {/* Invoices List */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl">
              <div className="px-6 py-4 border-b border-slate-700/50">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <i className="fas fa-list text-green-400" />
                  All Invoices ({filteredInvoices.length})
                </h2>
              </div>
              
              {loading ? (
                <div className="p-6">
                  <div className="animate-pulse space-y-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="border border-slate-700/30 rounded-lg p-4">
                        <div className="h-4 bg-slate-700/50 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-slate-700/50 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-slate-700/50 rounded w-1/4"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : filteredInvoices.length === 0 ? (
                <div className="p-6">
                  <div className="text-center py-12">
                    <div className="text-gray-500 mb-4">
                      <i className="fas fa-file-invoice text-4xl" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">No invoices found</h3>
                    <p className="text-gray-400">No invoices match your current filters.</p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-slate-700/30">
                  {filteredInvoices.map((invoice) => (
                    <div
                      key={invoice.invoiceId}
                      onClick={() => handleInvoiceClick(invoice)}
                      className="p-6 hover:bg-slate-700/30 cursor-pointer transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-base font-medium text-white group-hover:text-green-300 transition-colors">
                              #{invoice.invoiceId.slice(-8)}
                            </h3>
                            <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium backdrop-blur-sm ${getStatusColor(invoice.status)}`}>
                              <i className={`fas ${invoice.status === 'completed' ? 'fa-check-circle' : invoice.status === 'failed' ? 'fa-times-circle' : 'fa-clock'} mr-1 text-xs`} />
                              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                            </span>
                            {invoice.serverCreationStatus && (
                              <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium backdrop-blur-sm ${getServerStatusColor(invoice.serverCreationStatus)}`}>
                                <i className={`fas ${invoice.serverCreationStatus === 'completed' ? 'fa-server' : invoice.serverCreationStatus === 'failed' ? 'fa-exclamation-triangle' : 'fa-cog'} mr-1 text-xs`} />
                                {invoice.serverCreationStatus.charAt(0).toUpperCase() + invoice.serverCreationStatus.slice(1)}
                              </span>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-400">
                            <div>
                              <span className="text-gray-500">Customer:</span>
                              <p className="text-white">{invoice.userName}</p>
                              <p className="text-gray-300 text-xs">{invoice.userEmail}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Amount:</span>
                              <p className="text-white font-semibold">{formatCurrency(invoice.amount, invoice.currency)}</p>
                            </div>
                            <div>
                              <span className="text-gray-500">Service:</span>
                              <p className="text-white capitalize">{invoice.serviceType}</p>
                              {invoice.planName && <p className="text-gray-300 text-xs">{invoice.planName}</p>}
                            </div>
                            <div>
                              <span className="text-gray-500">Created:</span>
                              <p className="text-white">{new Date(invoice.createdAt).toLocaleDateString()}</p>
                              <p className="text-gray-300 text-xs">{formatDistanceToNow(new Date(invoice.createdAt), { addSuffix: true })}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex-shrink-0 ml-4">
                          <i className="fas fa-chevron-right text-gray-500 group-hover:text-green-400 transition-colors" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
    </AdminRoute>
  );
}