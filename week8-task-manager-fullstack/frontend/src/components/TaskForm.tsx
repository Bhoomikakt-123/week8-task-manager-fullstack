import { FormEvent, useState } from 'react';
import { CreateTaskRequest, Task, TaskPriority } from '../types/task';

interface Props {
  initialTask?: Task;
  onSubmit: (data: any) => Promise<void>;
}

export default function TaskForm({ initialTask, onSubmit }: Props) {
  const [form, setForm] = useState({
    title: initialTask?.title ?? '',
    description: initialTask?.description ?? '',
    priority: (initialTask?.priority ?? 'MEDIUM') as TaskPriority,
    dueDate: initialTask?.dueDate ? initialTask.dueDate.slice(0, 16) : '',
    status: initialTask?.status ?? 'TODO',
  });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const payload: CreateTaskRequest & { status?: string } = {
      title: form.title,
      description: form.description,
      priority: form.priority,
      dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : undefined,
      status: form.status,
    };
    await onSubmit(payload);
    if (!initialTask) setForm({ title: '', description: '', priority: 'MEDIUM', dueDate: '', status: 'TODO' });
  };

  return (
    <form className="card task-form" onSubmit={submit}>
      <h3>{initialTask ? 'Edit Task' : 'Create Task'}</h3>
      <input placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} />
      <div className="grid-two">
        <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as TaskPriority })}>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="TODO">Todo</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>
      <input type="datetime-local" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
      <button type="submit">{initialTask ? 'Update Task' : 'Add Task'}</button>
    </form>
  );
}
