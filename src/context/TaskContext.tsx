import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/api';
import AuthContext from './AuthContext';

export type Task = {
  _id: string;
  title: string;
  description?: string;
  isCompleted?: boolean;
  priority?: number;
  deadline?: string;
  createdAt?: string;
  category?: string;
  categories?: string[];
};

type TaskContextType = {
  tasks: Task[];
  loading: boolean;
  fetchTasks: () => Promise<void>;
  createTask: (data: any) => Promise<void>;
  updateTask: (id: string, data: any) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
};

export const TaskContext = createContext<TaskContextType>({
  tasks: [],
  loading: false,
  fetchTasks: async () => {},
  createTask: async () => {},
  updateTask: async () => {},
  deleteTask: async () => {},
});

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { token } = useContext(AuthContext);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/task/getalltasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) setTasks(res.data.tasks);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (data: Task) => {
    await api.post('/task/addtask', data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const updateTask = async (id: string, data: any) => {
    await api.put(`/task/updatetask/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const deleteTask = async (id: string) => {
    await api.delete(`/task/deletetask/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  useEffect(() => {
    if (token) fetchTasks();
  }, [token]);

  return (
    <TaskContext.Provider
      value={{ tasks, loading, fetchTasks, createTask, updateTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
};
