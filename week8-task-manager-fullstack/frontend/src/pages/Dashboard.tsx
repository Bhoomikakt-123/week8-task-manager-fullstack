import Header from '../components/Layout/Header';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';

export default function Dashboard() {
  const { createTask, loading, error } = useTasks();

  return (
    <div className="page-shell">
      <Header />
      <main className="dashboard-grid">
        <section>
          <TaskForm onSubmit={createTask} />
          {loading && <div className="card">Loading tasks...</div>}
          {error && <div className="card error">{error}</div>}
        </section>
        <section>
          <TaskList />
        </section>
      </main>
    </div>
  );
}
