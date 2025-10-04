
import React from 'react';
import type { TaskPriority } from '../types';
import { PRIORITY_COLORS } from '../constants';

interface PriorityBadgeProps {
  priority: TaskPriority;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const colorClass = PRIORITY_COLORS[priority] || 'bg-gray-500';

  return (
    <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${colorClass}`}>
      {priority}
    </span>
  );
};
