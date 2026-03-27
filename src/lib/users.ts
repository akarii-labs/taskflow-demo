import { User } from '@/types';

const users: User[] = [
  { id: 'user-1', name: 'Alex Chen', email: 'alex@taskflow.io', avatar: 'AC' },
  { id: 'user-2', name: 'Jamie Park', email: 'jamie@taskflow.io', avatar: 'JP' },
  { id: 'user-3', name: 'Sam Rivera', email: 'sam@taskflow.io', avatar: 'SR' },
];

export function getAllUsers(): User[] {
  return users;
}

export function getUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}
