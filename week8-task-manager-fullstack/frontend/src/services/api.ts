import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, PaginatedResponse } from '../types/task';
import { AuthResponse } from '../types/auth';

class ApiService {
  private axiosInstance: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: { 'Content-Type': 'application/json' },
    });

    this.axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem('accessToken');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest?._retry) {
          originalRequest._retry = true;
          const refreshToken = localStorage.getItem('refreshToken');
          if (!refreshToken) {
            this.clearTokens();
            throw error;
          }
          try {
            const response = await axios.post(`${this.baseURL}/auth/refresh`, { refreshToken });
            const data = response.data as AuthResponse;
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
            return this.axiosInstance(originalRequest);
          } catch (refreshError) {
            this.clearTokens();
            window.location.href = '/login';
            throw refreshError;
          }
        }
        throw error;
      }
    );
  }

  clearTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  async register(name: string, email: string, password: string) {
    await this.axiosInstance.post('/auth/register', { name, email, password });
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.axiosInstance.post('/auth/login', { email, password });
    return response.data;
  }

  async logout() {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      await this.axiosInstance.post('/auth/logout', { refreshToken });
    }
    this.clearTokens();
  }

  async getTasks(params?: Record<string, unknown>): Promise<PaginatedResponse<Task>> {
    const response = await this.axiosInstance.get('/tasks', { params });
    return response.data;
  }

  async getTask(id: number): Promise<Task> {
    const response = await this.axiosInstance.get(`/tasks/${id}`);
    return response.data;
  }

  async createTask(task: CreateTaskRequest): Promise<Task> {
    const response = await this.axiosInstance.post('/tasks', task);
    return response.data;
  }

  async updateTask(id: number, task: UpdateTaskRequest): Promise<Task> {
    const response = await this.axiosInstance.put(`/tasks/${id}`, task);
    return response.data;
  }

  async updateTaskStatus(id: number, status: string): Promise<Task> {
    const response = await this.axiosInstance.put(`/tasks/${id}/status`, { status });
    return response.data;
  }

  async deleteTask(id: number): Promise<void> {
    await this.axiosInstance.delete(`/tasks/${id}`);
  }
}

export const apiService = new ApiService();
