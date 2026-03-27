import { NextResponse } from 'next/server';
import { getAllTasks, createTask } from '@/lib/tasks';

export async function GET() {
  const tasks = getAllTasks();
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title) {
    return NextResponse.json({ error: 'Title is required' }, { status: 400 });
  }

  const task = createTask({
    title: body.title,
    description: body.description,
    status: body.status ?? 'todo',
    assigneeId: body.assigneeId,
    createdBy: body.createdBy ?? 'anonymous',
    priority: body.priority ?? 'medium',
    tags: body.tags ?? [],
    dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
  });

  return NextResponse.json(task, { status: 201 });
}
