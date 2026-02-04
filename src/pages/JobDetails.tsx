import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePolling } from '../hooks/useApi';
import { ApiService } from '../services/api';
import { JobResponse, Agent } from '../types';
import { formatDistanceToNow, format } from 'date-fns';
import {
  ArrowLeftIcon,
  ClipboardDocumentIcon,
  ArrowDownTrayIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  PlayIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

export default function JobDetails() {
  const { jobId } = useParams<{ jobId: string }>();
  const [activeTab, setActiveTab] = useState<'stdout' | 'stderr' | 'metadata'>('stdout');

  const { data: jobResponse, loading } = usePolling<JobResponse>(() => ApiService.getJob(jobId!), 5000, [jobId]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const downloadResult = () => {
    if (!jobResponse?.result) return;

    const content = `Job ID: ${jobResponse.job.id}
Command: ${jobResponse.job.command}
Exit Code: ${jobResponse.result.exit_code}
Duration: ${jobResponse.result.duration}ms

=== STDOUT ===
${jobResponse.result.stdout}

=== STDERR ===
${jobResponse.result.stderr}`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `job-${jobId}-result.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case 'failed':
        return <XCircleIcon className="h-5 w-5 text-red-500" />;
      case 'running':
        return <PlayIcon className="h-5 w-5 text-blue-500" />;
      case 'timeout':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium';
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100`;
      case 'running':
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100`;
      case 'timeout':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300`;
    }
  };

  if (loading && !jobResponse) {
    return (
      <div className="animate-pulse px-4 py-6 sm:px-0">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
        <div className="space-y-4">
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (!jobResponse) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="text-center">
          <XCircleIcon className="mx-auto h-12 w-12 text-red-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">Job not found</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">The job with ID {jobId} could not be found.</p>
          <Link
            to="/history"
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 dark:bg-blue-800 dark:text-blue-100 dark:hover:bg-blue-700"
          >
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Back to History
          </Link>
        </div>
      </div>
    );
  }

  const { job, result, has_result } = jobResponse;

  return (
    <div className="px-4 py-6 sm:px-0">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <Link to="/history" className="p-2 rounded-md text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Job Details</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{job.id}</p>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusIcon(job.status)}
            <span className={getStatusBadge(job.status)}>{job.status}</span>
          </div>
        </div>
      </div>

      {/* Job Info */}
      <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg mb-6">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Job Information</h3>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700">
          <dl>
            <div className="bg-gray-50 dark:bg-gray-700 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Command</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2 font-mono bg-gray-100 dark:bg-gray-600 px-3 py-2 rounded">
                {job.command}
              </dd>
            </div>
            <div className="bg-white dark:bg-gray-800 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Agent ID</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2 font-mono">{job.agent_id}</dd>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Creator</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">{job.creator}</dd>
            </div>
            <div className="bg-white dark:bg-gray-800 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Timeout</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">{job.timeout} seconds</dd>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Created</dt>
              <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">
                {format(new Date(job.created_at), 'PPpp')}
                <span className="text-gray-500 dark:text-gray-400 ml-2">({formatDistanceToNow(new Date(job.created_at), { addSuffix: true })})</span>
              </dd>
            </div>
            {job.started_at && (
              <div className="bg-white dark:bg-gray-800 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Started</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">{format(new Date(job.started_at), 'PPpp')}</dd>
              </div>
            )}
            {job.completed_at && (
              <div className="bg-gray-50 dark:bg-gray-700 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Completed</dt>
                <dd className="mt-1 text-sm text-gray-900 dark:text-white sm:mt-0 sm:col-span-2">{format(new Date(job.completed_at), 'PPpp')}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Results */}
      {has_result && result ? (
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">Execution Result</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Exit Code: {result.exit_code} • Duration: {result.duration}ms
              </p>
            </div>
            <button
              onClick={downloadResult}
              className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ArrowDownTrayIcon className="mr-2 h-4 w-4" />
              Download
            </button>
          </div>

          {/* Tabs */}
          <div className="border-t border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8 px-4" aria-label="Tabs">
              {[
                { id: 'stdout', name: 'Stdout', count: result.stdout?.length || 0 },
                { id: 'stderr', name: 'Stderr', count: result.stderr?.length || 0 },
                { id: 'metadata', name: 'Metadata' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
                >
                  <span>{tab.name}</span>
                  {tab.count !== undefined && (
                    <span className="bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-gray-300 py-0.5 px-2 rounded-full text-xs">
                      {tab.count > 0 ? `${tab.count} chars` : 'empty'}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="px-4 py-5 sm:p-6">
            {activeTab === 'stdout' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Standard Output</h4>
                  {result.stdout && (
                    <button
                      onClick={() => copyToClipboard(result.stdout)}
                      className="inline-flex items-center px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                      <ClipboardDocumentIcon className="mr-1 h-3 w-3" />
                      Copy
                    </button>
                  )}
                </div>
                <pre className="bg-gray-50 dark:bg-gray-700 border dark:border-gray-600 rounded-md p-4 text-sm font-mono overflow-auto max-h-96 text-gray-900 dark:text-gray-100">
                  {result.stdout || '(no output)'}
                </pre>
              </div>
            )}

            {activeTab === 'stderr' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Standard Error</h4>
                  {result.stderr && (
                    <button
                      onClick={() => copyToClipboard(result.stderr)}
                      className="inline-flex items-center px-2 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                      <ClipboardDocumentIcon className="mr-1 h-3 w-3" />
                      Copy
                    </button>
                  )}
                </div>
                <pre className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-md p-4 text-sm font-mono overflow-auto max-h-96 text-red-900 dark:text-red-100">
                  {result.stderr || '(no errors)'}
                </pre>
              </div>
            )}

            {activeTab === 'metadata' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">Execution Metadata</h4>
                <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Exit Code</dt>
                    <dd
                      className={`mt-1 text-sm font-mono ${result.exit_code === 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
                    >
                      {result.exit_code}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Duration</dt>
                    <dd className="mt-1 text-sm text-gray-900 dark:text-white font-mono">{result.duration}ms</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Completed At</dt>
                    <dd className="mt-1 text-sm text-gray-900 dark:text-white">{format(new Date(result.completed_at), 'PPpp')}</dd>
                  </div>
                  {result.error && (
                    <div>
                      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Error</dt>
                      <dd className="mt-1 text-sm text-red-600 dark:text-red-400">{result.error}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg">
          <div className="px-4 py-8 text-center">
            <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No result available</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">The job is still {job.status} or has not produced any output yet.</p>
          </div>
        </div>
      )}
    </div>
  );
}
