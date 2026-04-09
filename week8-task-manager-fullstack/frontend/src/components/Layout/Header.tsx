import { useAuth } from '../../hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <div>
        <h1>Task Manager</h1>
        <p>Frontend + Backend Integration Project</p>
      </div>
      <div className="header-actions">
        <span>{user?.name}</span>
        <button onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
