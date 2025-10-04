
import React, { useState } from 'react';
import { taskPriorities, taskStatuses } from '../types';
import type { Task, TaskPriority, TaskStatus } from '../types';

interface AddTaskFormProps {
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onCancel: () => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask, onCancel }) => {
  const [requestId, setRequestId] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('Medium');
  const [status, setStatus] = useState<TaskStatus>('Pending');
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestId || !description || !targetDate) {
      alert('Please fill out all required fields.');
      return;
    }
    onAddTask({
      requestId,
      description,
      priority,
      status,
      targetDate,
    });
    // Reset form
    setRequestId('');
    setDescription('');
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-white">Add New Task</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-400 mb-1">Feature Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
            rows={3}
            required
          />
        </div>
        
        <div>
          <label htmlFor="requestId" className="block text-sm font-medium text-gray-400 mb-1">Request ID</label>
          <input
            type="text"
            id="requestId"
            value={requestId}
            onChange={(e) => setRequestId(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
            required
          />
        </div>

        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-gray-400 mb-1">Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as TaskPriority)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
          >
            {taskPriorities.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-400 mb-1">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as TaskStatus)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
          >
            {taskStatuses.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="targetDate" className="block text-sm font-medium text-gray-400 mb-1">Target Date</label>
          <input
            type="date"
            id="targetDate"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-secondary focus:border-transparent transition"
            required
          />
        </div>

        <div className="md:col-span-2 flex justify-end items-center space-x-4 mt-4">
          <button type="button" onClick={onCancel} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
            Cancel
          </button>
          <button type="submit" className="bg-brand-secondary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition duration-300">
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};
