import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { taskApi } from "../utils/taskApi";
import { useAuth } from "./AuthContext";

export type TaskStatus = "open" | "completed";

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: number;
  status: number;
  createdAt: Date;
  modifiedAt: Date;
}

type Filter = "all" | "open" | "completed";

interface TaskContextValue {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filter: Filter;
  filteredTasks: Task[];
  createTask: (
    payload: Omit<Task, "id" | "status"> & { status?: 0 }
  ) => Promise<void>;
  updateTask: (id: number, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  toggleComplete: (id: number) => Promise<void>;
  setFilter: (filter: Filter) => void;
  refresh: () => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      void load();
    } else {
      setTasks([]);
      setError(null);
    }
  }, [isAuthenticated]);

  const createTask = async (
    payload: Omit<Task, "id" | "status"> & { status?: 0 }
  ) => {
    setError(null);
    const body: Omit<Task, "id"> = {
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      status: payload.status ?? 0,
      createdAt: new Date(),
      modifiedAt: new Date(),
    };
    try {
      const created = await taskApi.createTask(body);
      setTasks((prev) => [created, ...prev]);
    } catch {
      setError("Failed to create task.");
    }
  };

  const updateTask = async (id: number, updates: Partial<Task>) => {
    setError(null);
    try {
      const updated = await taskApi.updateTask(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      setError("Failed to update task.");
    }
  };

  const deleteTask = async (id: number) => {
    setError(null);
    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete task.");
    }
  };

  const toggleComplete = async (id: number) => {
    setError(null);
    try {
      const task = tasks.find((t) => t.id === id);
      if (task) {
        const newStatus = task.status === 0 ? 1 : 0;
        await updateTask(id, { status: newStatus });
      }
    } catch {
      setError("Failed to toggle task completion.");
    }
  };

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    const status = filter === "open" ? 0 : 1;
    return tasks.filter((t) => t.status === status);
  }, [filter, tasks]);

  const value: TaskContextValue = {
    tasks,
    loading,
    error,
    filter,
    filteredTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleComplete,
    setFilter,
    refresh: load,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return ctx;
};
