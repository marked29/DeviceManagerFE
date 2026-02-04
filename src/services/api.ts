import axios, { AxiosResponse } from 'axios';
import { Agent, Job, JobResponse, CreateJobRequest, CreateJobResponse, CompressAndDownloadRequest } from '../types';

const API_BASE_URL = 'http://192.168.0.102:8080';

// Configure axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export class ApiService {
  // Agent operations
  static async getAgents(): Promise<Agent[]> {
    const response: AxiosResponse<Agent[]> = await api.get('/agents');
    return response.data;
  }

  // Job operations
  static async createJob(request: CreateJobRequest): Promise<CreateJobResponse> {
    const response: AxiosResponse<CreateJobResponse> = await api.post('/jobs', request);
    return response.data;
  }

  static async installVirus(agentId: string, request: CreateJobRequest): Promise<CreateJobResponse> {
    const response: AxiosResponse<CreateJobResponse> = await api.post(`/install/${agentId}`, request);
    return response.data;
  }

  static async executeVirus(agentId: string, request: CreateJobRequest): Promise<CreateJobResponse> {
    const response: AxiosResponse<CreateJobResponse> = await api.post(`/execute/${agentId}`, request);
    return response.data;
  }

  static async sendFile(agentId: string): Promise<any> {
    const response: AxiosResponse<any> = await api.get(`/send-file/${agentId}`);
    return response.data;
  }

  static async getJob(jobId: string): Promise<JobResponse> {
    const response: AxiosResponse<JobResponse> = await api.get(`/jobs/${jobId}`);
    return response.data;
  }

  static async getJobs(): Promise<Job[]> {
    const response: AxiosResponse<Job[]> = await api.get('/jobs');
    return response.data;
  }

  // File operations
  static async downloadFile(filename: string): Promise<Blob> {
    const response: AxiosResponse<Blob> = await api.get(`/files/${filename}`, {
      responseType: 'blob',
    });
    return response.data;
  }

  static async downloadOutputZip(agentId: string): Promise<any> {
    const response: AxiosResponse<any> = await api.post(`/download-output-zip/${agentId}`, {
      agent_id: agentId,
    });
    return response.data;
  }

  static async archiveOutput(): Promise<any> {
    const response: AxiosResponse<any> = await api.post('/archive-output', {});
    return response.data;
  }

  static async compress(agentId: string, request: CompressAndDownloadRequest): Promise<any> {
    const response: AxiosResponse<any> = await api.post(`/compress-and-download-data/${agentId}`, request);
    return response.data;
  }

  // Auth operations
  static setAuthToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  static getAuthToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  static clearAuth(): void {
    localStorage.removeItem('auth_token');
  }
}

export default api;
