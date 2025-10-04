
import React from 'react';
import type { Task, TaskStatus } from '../types';
import { TaskRow } from './TaskRow';

interface TaskTableProps {
  tasks: Task[];
  onCheckStatus: (id: string) => void;
  onDeleteTask: (id:string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  checkingTaskId: string | null;
}

export const TaskTable: React.FC<TaskTableProps> = ({ tasks, onCheckStatus, onDeleteTask, onStatusChange, checkingTaskId }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-20 px-6">
        <h3 className="text-xl font-semibold text-gray-400">No Tasks Found</h3>
        <p className="text-gray-500 mt-2">Click "Add Task" to get started.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-700">
        <thead className="bg-slate-900/50">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Request ID</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Priority</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Description</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Target Date</th>
            <th scope="col" className="relative px-6 py-3">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="bg-slate-800 divide-y divide-slate-700">
          {tasks.map((task) => (
            <TaskRow 
              key={task.id}
              task={task}
              onCheckStatus={onCheckStatus}
              onDeleteTask={onDeleteTask}
              onStatusChange={onStatusChange}
              isChecking={checkingTaskId === task.id}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
