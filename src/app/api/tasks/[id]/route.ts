import { NextResponse } from 'next/server';
import { getTaskById, updateTask, deleteTask } from '@/lib/tasks';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const task = getTaskById(params.id);
  if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  return NextResponse.json(task);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const task = updateTask(params.id, body);
  if (!task) return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  return NextResponse.json(task);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const deleted = deleteTask(params.id);
  if (!deleted) return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  return NextResponse.json({ success: true });
}
