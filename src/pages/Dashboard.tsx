import React, { useState } from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { usePolling } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { Agent } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { ComputerDesktopIcon, SignalIcon, SignalSlashIcon, WifiIcon } from '@heroicons/react/24/outline';

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'offline'>('all');

  // Используем WebSocket для real-time обновлений
  const { agents, connected, error: wsError } = useWebSocket('ws://localhost:8080/ws/agents');

  // Fallback: используем polling если WebSocket не работает
  const {
    data: polledAgents,
    loading,
    error: apiError,
  } = usePolling<Agent[]>(
    () => ApiService.getAgents(),
    connected ? 60000 : 15000 // Увеличиваем интервал если WebSocket работает
  );

  // Используем WebSocket данные если доступны, иначе polling
  const displayAgents = connected ? agents : polledAgents || [];

  const filteredAgents =
    displayAgents?.filter((agent) => {
      if (statusFilter === 'all') return true;
      return agent.status === statusFilter;
    }) || [];

  const onlineCount = displayAgents?.filter((agent) => agent.status === 'online').length || 0;
  const offlineCount = displayAgents?.filter((agent) => agent.status === 'offline').length || 0;

  const getStatusBadge = (status: string) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    if (status === 'online') {
      return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100`;
    }
    return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100`;
  };

  const getStatusIcon = (status: string) => {
    if (status === 'online') {
      return <SignalIcon className="h-4 w-4 text-green-500" />;
    }
    return <SignalSlashIcon className="h-4 w-4 text-red-500" />;
  };

  if (loading && !displayAgents.length) {
    return (
      <div className="animate-pulse">
        <div className="px-4 py-6 sm:px-0">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 dark:bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (apiError && !connected) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-md p-4">
          <div className="text-red-800 dark:text-red-200">Failed to load agents: {apiError}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      {/* Header with connection status */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Agent Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Monitor and manage your connected devices</p>
          </div>
          <div className="flex items-center space-x-2">
            <WifiIcon className={`h-5 w-5 ${connected ? 'text-green-500' : 'text-gray-400'}`} />
            <span className={`text-sm ${connected ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>{connected ? 'Real-time' : 'Polling'}</span>
          </div>
        </div>
        {wsError && <div className="mt-2 text-sm text-yellow-600 dark:text-yellow-400">WebSocket error: {wsError}. Using polling mode.</div>}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ComputerDesktopIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Total Agents</dt>
                  <dd className="text-lg font-medium text-gray-900 dark:text-white">{displayAgents?.length || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <SignalIcon className="h-6 w-6 text-green-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Online</dt>
                  <dd className="text-lg font-medium text-green-600 dark:text-green-400">{onlineCount}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <SignalSlashIcon className="h-6 w-6 text-red-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">Offline</dt>
                  <dd className="text-lg font-medium text-red-600 dark:text-red-400">{offlineCount}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Agents</h2>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | 'online' | 'offline')}
              className="block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            >
              <option value="all">All Status</option>
              <option value="online">Online Only</option>
              <option value="offline">Offline Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Agents Table */}
      <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredAgents.map((agent) => (
            <li key={agent.id}>
              <div className="px-4 py-4 flex items-center justify-between">
                <div className="flex items-center min-w-0 flex-1">
                  <div className="flex-shrink-0 mr-4">{getStatusIcon(agent.status)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{agent.hostname}</p>
                      <div className="ml-2 flex-shrink-0">
                        <span className={getStatusBadge(agent.status)}>{agent.status}</span>
                      </div>
                    </div>
                    <div className="mt-1">
                      <p className="text-sm text-gray-500 dark:text-gray-400">{agent.os_version}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        Last seen: {formatDistanceToNow(new Date(agent.last_seen), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {filteredAgents.length === 0 && (
          <div className="px-4 py-8 text-center">
            <ComputerDesktopIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No agents found</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {statusFilter === 'all' ? 'No agents are currently registered.' : `No ${statusFilter} agents found.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
