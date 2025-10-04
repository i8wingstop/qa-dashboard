import React from 'react';
import { taskStatuses } from '../types';
import type { Task, TaskStatus } from '../types';
import { PriorityBadge } from './PriorityBadge';
import { STATUS_COLORS } from '../constants';

interface TaskRowProps {
  task: Task;
  onCheckStatus: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  isChecking: boolean;
}

export const TaskRow: React.FC<TaskRowProps> = ({ task, onCheckStatus, onDeleteTask, onStatusChange, isChecking }) => {
  const statusColorClass = STATUS_COLORS[task.status] || 'bg-gray-500/20 text-gray-400';

  return (
    <tr className="hover:bg-slate-700/50 transition-colors duration-200">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{task.requestId}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <PriorityBadge priority={task.priority} />
      </td>
      <td className="px-6 py-4 whitespace-normal text-sm text-gray-300 max-w-sm break-words">{task.description}</td>
      <td className="px-6 py-4 whitespace-nowrap">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          className={`w-full cursor-pointer font-semibold rounded-md border-0 py-1.5 pl-3 pr-8 ring-1 ring-inset ring-transparent focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6 appearance-none transition-colors ${statusColorClass}`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
            backgroundPosition: 'right 0.5rem center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '1.5em 1.5em',
          }}
        >
          {taskStatuses.map(s => <option key={s} value={s} className="bg-slate-800 text-white font-normal">{s}</option>)}
        </select>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{task.targetDate}</td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
        {task.status !== 'Completed' && (
            <button
            onClick={() => onCheckStatus(task.id)}
            disabled={isChecking}
            className={`relative inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white transition-colors ${isChecking ? 'bg-gray-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'}`}
            >
            {isChecking && (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            {isChecking ? 'Checking...' : 'Check Status'}
            </button>
        )}
        <button
          onClick={() => onDeleteTask(task.id)}
          className="text-red-500 hover:text-red-700 transition"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </td>
    </tr>
  );
};