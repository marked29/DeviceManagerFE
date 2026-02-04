// API Types
export interface Agent {
  id: string;
  hostname: string;
  os_version: string;
  last_seen: string;
  status: 'online' | 'offline';
}

export interface Job {
  id: string;
  agent_id: string;
  command: string;
  timeout: number;
  creator: string;
  status: 'pending' | 'running' | 'completed' | 'failed' | 'timeout';
  created_at: string;
  started_at?: string;
  completed_at?: string;
}

export interface JobResult {
  job_id: string;
  exit_code: number;
  stdout: string;
  stderr: string;
  duration: number;
  error?: string;
  completed_at: string;
}

export interface JobResponse {
  job: Job;
  result: JobResult | null;
  has_result: boolean;
}

export interface CreateJobRequest {
  agent_id: string;
  command: string;
  timeout: number;
  creator: string;
}

export interface CreateJobResponse {
  job_id: string;
  status: string;
}

export interface CompressAndDownloadRequest {
  agent_id: string;
}

// UI Types
export interface Theme {
  isDark: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}
