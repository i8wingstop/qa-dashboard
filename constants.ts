
import type { TaskPriority, TaskStatus } from './types';

export const STATUS_COLORS: { [key in TaskStatus]: string } = {
  Pending: 'bg-status-pending/20 text-status-pending',
  'On Hold': 'bg-status-onhold/20 text-status-onhold',
  'In Progress': 'bg-status-inprogress/20 text-status-inprogress',
  Completed: 'bg-status-completed/20 text-status-completed',
};

export const PRIORITY_COLORS: { [key in TaskPriority]: string } = {
  Low: 'bg-sky-500/20 text-sky-400',
  Medium: 'bg-yellow-500/20 text-yellow-400',
  High: 'bg-orange-500/20 text-orange-400',
  Critical: 'bg-red-600/20 text-red-500',
};
