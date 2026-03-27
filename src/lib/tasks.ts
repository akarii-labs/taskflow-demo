import { Task, TaskStatus } from '@/types';

// In-memory store for demo purposes
// TODO: Replace with real database (e.g. Postgres, SQLite)
let tasks: Task[] = [
  {
    id: '1',
    title: 'Set up authentication',
    description: 'Implement user login and registration with JWT tokens',
    status: 'done',
    assigneeId: 'user-1',
    createdBy: 'user-1',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-12'),
    priority: 'high',
    tags: ['auth', 'backend'],
  },
  {
    id: '2',
    title: 'Build task list UI',
    description: 'Create the main task list view with filtering and sorting',
    status: 'in_progress',
    assigneeId: 'user-2',
    createdBy: 'user-1',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-13'),
    priority: 'high',
    tags: ['frontend', 'ui'],
  },
  {
    id: '3',
    title: 'Add email notifications',
    description: 'Send email when a task is assigned or due date is approaching',
    status: 'todo',
    createdBy: 'user-1',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    priority: 'medium',
    tags: ['notifications', 'backend'],
  },
  {
    id: '4',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints with examples',
    status: 'todo',
    createdBy: 'user-2',
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13'),
    priority: 'low',
    tags: ['docs'],
  },
];

export function getAllTasks(): Task[] {
  return tasks;
}

export function getTaskById(id: string): Task | undefined {
  return tasks.find(t => t.id === id);
}

export function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter(t => t.status === status);
}

export function createTask(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
  const task: Task = {
    ...data,
    id: Math.random().toString(36).slice(2),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  tasks.push(task);
  return task;
}

export function updateTask(id: string, updates: Partial<Task>): Task | null {
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return null;

  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date(),
  };
  return tasks[index];
}

export function deleteTask(id: string): boolean {
  const before = tasks.length;
  tasks = tasks.filter(t => t.id !== id);
  return tasks.length < before;
}
