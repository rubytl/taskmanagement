import axios from "axios";
import type { Task } from "../state/TaskContext";
import { VITE_API_BASE_URL } from "../../index";
import { tokenStore } from "./tokenStore";

const client = axios.create({
  baseURL: VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add JWT token in Authorization header
client.interceptors.request.use(
  (config) => {
    const token = tokenStore.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const taskApi = {
  async getTasks(): Promise<Task[]> {
    const res = await client.get<Task[]>("/api/Tasks");
    return res.data;
  },
  async createTask(task: Omit<Task, "id">): Promise<Task> {
    const res = await client.post<Task>("/api/Tasks", task);
    return res.data;
  },
  async updateTask(id: number, updates: Partial<Task>): Promise<Task> {
    const res = await client.put<Task>(`/api/Tasks/${id}`, updates);
    return res.data;
  },
  async deleteTask(id: number): Promise<void> {
    await client.delete(`/api/Tasks/${id}`);
  },
};
