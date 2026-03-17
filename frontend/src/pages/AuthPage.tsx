import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { User } from '../types';
import { appImages } from '../assets';
import { AnimatedButton } from '../components/AnimatedButton';
import { pageMotion } from '../motion';

interface AuthResponse {
  token: string;
  user: User;
}

export const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const data = await request<AuthResponse>(`/auth/${mode}`, {
        method: 'POST',
        body: JSON.stringify(mode === 'register' ? { name, email, password } : { email, password })
      });

      login(data.token, data.user);

      if (data.user.role === 'student') navigate('/student');
      if (data.user.role === 'vendor') navigate('/vendor');
      if (data.user.role === 'admin') navigate('/admin');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <motion.div {...pageMotion} className="auth-grid">
      <section className="hero-panel">
        <img src={appImages.authHero} alt="Campus dining" />
        <div className="hero-overlay" />
        <div className="hero-copy">
          <span className="eyebrow">Bennett University</span>
          <h2>Food ordering that feels like magic, not queue physics.</h2>
          <p>Sign in, pick your outlet, place order, and walk to pickup when ready.</p>
        </div>
      </section>

      <section className="auth-card">
        <h3>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
        <p className="sub">Use your Bennett email to continue.</p>

        <form onSubmit={onSubmit} className="form-col">
          {mode === 'register' && (
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
          )}
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="College Email" required />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          {error && <p className="error-text">{error}</p>}
          <AnimatedButton type="submit" className="btn-primary">
            {mode === 'login' ? 'Login' : 'Register'}
          </AnimatedButton>
        </form>

        <button className="link-btn" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          Switch to {mode === 'login' ? 'Register' : 'Login'}
        </button>
      </section>
    </motion.div>
  );
};
