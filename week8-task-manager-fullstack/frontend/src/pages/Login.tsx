import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (data: { name?: string; email: string; password: string }) => {
    if (mode === 'register') {
      await register(data.name || '', data.email, data.password);
      setMode('login');
      return;
    }
    await login(data.email, data.password);
    navigate('/');
  };

  return (
    <div className="auth-page">
      <LoginForm mode={mode} onSubmit={handleSubmit} />
      <button className="link-button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
      </button>
    </div>
  );
}
