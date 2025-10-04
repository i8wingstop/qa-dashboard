
import { useState, useEffect } from 'react';
import type { Task } from '../types';

const STORAGE_KEY = 'qa_dashboard_tasks';

const initialTasks: Task[] = [
    {
        id: '1',
        requestId: 'BUG-001',
        priority: 'High',
        description: 'User login fails with incorrect password message',
        status: 'In Progress',
        targetDate: new Date().toISOString().split('T')[0],
    },
    {
        id: '2',
        requestId: 'FTR-002',
        priority: 'Medium',
        description: 'Add "Export to CSV" functionality to reports page',
        status: 'Pending',
        targetDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    {
        id: '3',
        requestId: 'BUG-003',
        priority: 'Critical',
        description: 'Application crashes on startup for Android 12 users',
        status: 'On Hold',
        targetDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
];


export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const storedTasks = window.localStorage.getItem(STORAGE_KEY);
      return storedTasks ? JSON.parse(storedTasks) : initialTasks;
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return initialTasks;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [tasks]);

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = { ...task, id: new Date().toISOString() };
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const updateTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks(prevTasks => prevTasks.map(task => (task.id === id ? { ...task, ...updatedFields } : task)));
  };

  const deleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return { tasks, addTask, updateTask, deleteTask };
};
