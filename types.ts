
export const taskStatuses = ['Pending', 'On Hold', 'In Progress', 'Completed'] as const;
export type TaskStatus = typeof taskStatuses[number];

export const taskPriorities = ['Low', 'Medium', 'High', 'Critical'] as const;
export type TaskPriority = typeof taskPriorities[number];

export interface Task {
  id: string;
  requestId: string;
  priority: TaskPriority;
  description: string;
  status: TaskStatus;
  targetDate: string; // ISO string format: YYYY-MM-DD
}
