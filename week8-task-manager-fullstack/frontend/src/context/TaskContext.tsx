import { createContext, useEffect, useMemo, useState } from 'react';
import { apiService } from '../services/api';
import { connectTaskSocket } from '../services/websocket';
import { CreateTaskRequest, Task, TaskStatus, UpdateTaskRequest } from '../types/task';

interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (data: CreateTaskRequest) => Promise<void>;
  updateTask: (id: number, data: UpdateTaskRequest) => Promise<void>;
  updateTaskStatus: (id: number, status: TaskStatus) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
}

export const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getTasks({ size: 100, sort: 'createdAt,desc' });
      setTasks(response.content);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (data: CreateTaskRequest) => {
    await apiService.createTask(data);
    await fetchTasks();
  };

  const updateTask = async (id: number, data: UpdateTaskRequest) => {
    await apiService.updateTask(id, data);
    await fetchTasks();
  };

  const updateTaskStatus = async (id: number, status: TaskStatus) => {
    await apiService.updateTaskStatus(id, status);
    await fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await apiService.deleteTask(id);
    await fetchTasks();
  };

  useEffect(() => {
    if (localStorage.getItem('accessToken')) fetchTasks();
    const disconnect = connectTaskSocket(() => fetchTasks());
    return () => { disconnect(); };
  }, []);

  const value = useMemo(() => ({ tasks, loading, error, fetchTasks, createTask, updateTask, updateTaskStatus, deleteTask }), [tasks, loading, error]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
