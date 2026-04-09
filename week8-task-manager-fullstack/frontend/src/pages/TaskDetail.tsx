import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import TaskForm from '../components/TaskForm';
import { apiService } from '../services/api';
import { Task } from '../types/task';
import { useTasks } from '../hooks/useTasks';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateTask, deleteTask } = useTasks();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    if (id) apiService.getTask(Number(id)).then(setTask);
  }, [id]);

  if (!task) return <div className="center-screen">Loading task...</div>;

  return (
    <div className="page-shell">
      <Header />
      <main className="detail-shell">
        <TaskForm initialTask={task} onSubmit={async (data) => { await updateTask(task.id, data); navigate('/'); }} />
        <div className="card">
          <h3>Task Details</h3>
          <p><strong>Title:</strong> {task.title}</p>
          <p><strong>Status:</strong> {task.status}</p>
          <p><strong>Priority:</strong> {task.priority}</p>
          <p><strong>Description:</strong> {task.description || 'No description'}</p>
          <button className="danger" onClick={async () => { await deleteTask(task.id); navigate('/'); }}>Delete Task</button>
        </div>
      </main>
    </div>
  );
}
