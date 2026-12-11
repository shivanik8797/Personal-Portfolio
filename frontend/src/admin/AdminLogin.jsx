import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, LockKeyhole, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
export default function AdminLogin() {
  const { token, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (token)
    return <Navigate to="/admin" replace />;
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    }
    catch (e) {
      setError(e.message || 'Unable to sign in');
    }
    finally {
      setBusy(false);
    }
  }
  return <main className="login-page">
    <div className="login-art">
      <Link to="/" className="brand">SK<span>.</span></Link>
      <div>
        <p className="eyebrow">PRIVATE WORKSPACE</p>
        <h1>Make your<br /><span className="accent">work visible.</span></h1>
        <p className="lede">Manage your portfolio from one place.</p>
      </div>
      <Link to="/" className="inline-link"><ArrowLeft size={16} /> Public website</Link>
    </div>
    <div className="login-form-wrap">
      <div className="login-theme">
        <ThemeToggle />
      </div>
      <form className="login-form" onSubmit={submit}>
        <LockKeyhole size={30} className="accent" />
        <h2>Welcome back.</h2>
        <p className="muted">Sign in with your administrator account.</p>
        <label>Email<input

          type="email"

          required

          autoComplete="username"

          value={email}

          onChange={e => setEmail(e.target.value)}

        /></label>
        <label>Password<input

          type="password"

          required

          autoComplete="current-password"

          value={password}

          onChange={e => setPassword(e.target.value)}

        /></label>
        <button className="button primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <ArrowUpRight size={17} /></button>
        {error && <p className="form-status error" role="alert">
          {error}
        </p>}
        <small className="muted">Administrator authentication requires the backend to be running.</small>
      </form>
    </div>
  </main>;
}
