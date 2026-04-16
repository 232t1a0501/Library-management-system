import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBookOpen, FiLock, FiUser, FiArrowRight } from 'react-icons/fi';
import { AuthContext } from '../context/AuthContext';
import './Landing.css'; // Keep using the landing glass styles

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, signup } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setLoading(true);

    const result = isLogin 
      ? await login(username, password)
      : await signup(username, password);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="landing-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column' }}>
      <div className="landing-background">
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
        <div className="gradient-sphere sphere-3"></div>
      </div>
      
      <div className="logo fade-in-up" style={{ marginBottom: '2rem', animationDelay: '0.1s' }}>
        <FiBookOpen size={36} color="var(--primary)" />
        <span style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-main)', marginLeft: '0.5rem' }}>
          Lumina Library
        </span>
      </div>

      <div className="glass-card fade-in-up" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem', animationDelay: '0.2s' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            {isLogin ? 'Welcome Back, Librarian' : 'Register New Librarian'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
            {isLogin ? 'Enter your credentials to access the system.' : 'Create an account to manage the library.'}
          </p>
        </div>

        {error && (
          <div style={{ padding: '0.75rem', borderRadius: '0.5rem', background: '#fee2e2', color: '#ef4444', fontSize: '0.875rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', color: 'var(--text-main)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              <FiUser style={{ marginRight: '0.5rem' }} /> Username
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. libraryadmin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{ background: 'rgba(255, 255, 255, 0.7)' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', color: 'var(--text-main)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
              <FiLock style={{ marginRight: '0.5rem' }} /> Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ background: 'rgba(255, 255, 255, 0.7)' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Processing...' : (isLogin ? 'Login to Dashboard' : 'Create Account')}
            {!loading && <FiArrowRight />}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
          </span>
          <button 
            type="button" 
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, cursor: 'pointer', marginLeft: '0.5rem' }}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </div>
      </div>
    </div>
  );
}
