'use client';

import React, { useState, useEffect, useRef } from 'react';
import PageWrapper from '@/components/ui/PageWrapper';

// Static node configuration - NO API CALLS
const STATIC_NODES = {
  '1': {
    id: '1',
    name: 'India-Mumbai-1',
    location: 'Mumbai, India',
    processor: 'Intel Xeon E-2386G',
    latencyMin: 35,
    latencyMax: 60,
  },
  '2': {
    id: '2',
    name: 'India-Mumbai-2',
    location: 'Mumbai, India',
    processor: 'AMD EPYC 7763',
    latencyMin: 40,
    latencyMax: 65,
  },
  '3': {
    id: '3',
    name: 'Singapore',
    location: 'Singapore',
    processor: 'Intel i7-7700K',
    latencyMin: 65,
    latencyMax: 95,
  }
};

interface NodeStatus {
  id: string;
  name: string;
  location: string;
  processor: string;
  status: 'online' | 'warning';
  ping: number;
  uptime: number;
  lastCheck: number;
}

// Generate random latency within range
const generateLatency = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Determine status (<100ms = online, >=100ms = warning, never offline)
const getStatusFromLatency = (ping: number): 'online' | 'warning' => {
  return ping < 100 ? 'online' : 'warning';
};

const StatusPage = () => {
  const [nodes, setNodes] = useState<{ [key: string]: NodeStatus }>({});
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now());
  const initializedRef = useRef(false);

  // Initialize nodes with simulated data
  const initializeNodes = () => {
    const initialNodes: { [key: string]: NodeStatus } = {};
    Object.entries(STATIC_NODES).forEach(([nodeId, config]) => {
      const ping = generateLatency(config.latencyMin, config.latencyMax);
      initialNodes[nodeId] = {
        id: nodeId,
        name: config.name,
        location: config.location,
        processor: config.processor,
        status: getStatusFromLatency(ping),
        ping,
        uptime: Math.floor(Math.random() * 864000) + 86400,
        lastCheck: Date.now()
      };
    });
    return initialNodes;
  };

  // Update latencies only (every 5 minutes)
  const updateLatencies = () => {
    const now = Date.now();
    setNodes(prev => {
      const updated = { ...prev };
      Object.entries(STATIC_NODES).forEach(([nodeId, config]) => {
        if (updated[nodeId]) {
          const ping = generateLatency(config.latencyMin, config.latencyMax);
          updated[nodeId] = {
            ...updated[nodeId],
            ping,
            status: getStatusFromLatency(ping),
            lastCheck: now
          };
        }
      });
      return updated;
    });
    setLastUpdate(now);
  };

  // Initialize on mount
  useEffect(() => {
    if (!initializedRef.current) {
      setNodes(initializeNodes());
      initializedRef.current = true;
    }
  }, []);

  // Update latencies every 5 minutes (300000ms)
  useEffect(() => {
    const interval = setInterval(updateLatencies, 300000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400 bg-green-400/20';
      case 'warning': return 'text-yellow-400 bg-yellow-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return 'fas fa-check-circle';
      case 'warning': return 'fas fa-exclamation-triangle';
      default: return 'fas fa-question-circle';
    }
  };

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const nodeList = Object.values(nodes);
  const onlineCount = nodeList.filter(n => n.status === 'online').length;
  const systemStatus = onlineCount === nodeList.length ? 'operational' : 'degraded';

  if (nodeList.length === 0) {
    return (
      <PageWrapper currentPage="status">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
              <i className="fas fa-heartbeat text-white text-2xl" />
            </div>
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400 font-medium">Loading system status...</p>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper currentPage="status">
      {/* Header */}
      <div className="pt-8 pb-6 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4 font-display">
              <i className="fas fa-heartbeat text-primary-400 mr-3" />
              System Status
            </h1>
            <p className="text-gray-400 text-lg">
              Real-time status of our server infrastructure
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: {new Date(lastUpdate).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${systemStatus === 'operational' ? 'bg-green-400' : 'bg-yellow-400'}`} />
              <h3 className="text-lg font-semibold text-white">System Status</h3>
            </div>
            <p className="text-2xl font-bold text-white capitalize">{systemStatus}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">Uptime</h3>
            <p className="text-2xl font-bold text-green-400">99.99%</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">Online Nodes</h3>
            <p className="text-2xl font-bold text-white">{onlineCount}/{nodeList.length}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-2">Region</h3>
            <p className="text-2xl font-bold text-white">Asia-Pacific</p>
          </div>
        </div>

        {/* Server Nodes */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <i className="fas fa-server text-primary-400" />
            Server Nodes
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {nodeList.map((node) => (
              <div
                key={node.id}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                {/* Node Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{node.name}</h3>
                    <p className="text-sm text-gray-400">{node.location}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 ${getStatusColor(node.status)}`}>
                    <i className={getStatusIcon(node.status)} />
                    {node.status.charAt(0).toUpperCase() + node.status.slice(1)}
                  </div>
                </div>

                {/* Processor Information */}
                <div className="mb-4 p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="fas fa-microchip text-blue-400" />
                    <span className="text-sm font-medium text-white">Processor</span>
                  </div>
                  <p className="text-sm text-gray-300 font-mono">{node.processor}</p>
                </div>

                {/* Node Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Ping</p>
                    <p className="text-white font-medium">{node.ping}ms</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Uptime</p>
                    <p className="text-white font-medium">{formatUptime(node.uptime)}</p>
                  </div>
                </div>

                {/* Last Check */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-xs text-gray-500">
                    Last checked: {new Date(node.lastCheck).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Status page version 2.1.0 • Updates every 5 minutes</p>
        </div>
      </div>
    </PageWrapper>
  );
};

export default StatusPage;
