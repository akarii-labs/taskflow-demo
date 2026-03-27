import { getAllTasks } from '@/lib/tasks';
import { TaskCard } from '@/components/TaskCard';
import { TaskStatus } from '@/types';

const STATUS_COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: 'todo', label: 'To Do' },
  { status: 'in_progress', label: 'In Progress' },
  { status: 'done', label: 'Done' },
];

export default function Home() {
  const tasks = getAllTasks();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">TaskFlow</h1>
          <p className="text-gray-500 mt-1">Manage your team's work in one place</p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {STATUS_COLUMNS.map(({ status, label }) => {
            const columnTasks = tasks.filter(t => t.status === status);
            return (
              <div key={status} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-gray-700">{label}</h2>
                  <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                    {columnTasks.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {columnTasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
