import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';

export function LoginPage() {
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('hashed_password_123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      setLoading(false);
      navigate('/marketplace');
    } catch (err) {
      setError('Login failed. Please try again.');
      setLoading(false);
    }
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: '32px',
    backgroundColor: 'var(--bg-default)',
    minHeight: '100vh',
  };

  const formContainerStyle = {
    width: '100%',
    maxWidth: '480px',
    backgroundColor: 'var(--bg-paper)',
    padding: '48px',
    borderRadius: '4px',
    boxShadow: '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)',
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  };

  const fieldStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  };

  const labelStyle = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
  };

  const inputStyle = {
    padding: '14px 16px',
    fontSize: '1rem',
    border: '1px solid var(--divider)',
    borderRadius: '10px',
    backgroundColor: 'var(--bg-paper)',
    color: 'var(--text-primary)',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const submitButtonStyle = {
    padding: '0.6em 1.2em',
    fontSize: '1rem',
    fontWeight: '600',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginTop: '8px',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
  };

  const errorStyle = {
    padding: '12px 16px',
    backgroundColor: '#FEE8E8',
    color: '#C33',
    borderRadius: '10px',
    border: '1px solid #FCC',
    fontSize: '0.875rem',
    fontWeight: '500',
  };

  const demoStyle = {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: 'var(--bg-default)',
    borderRadius: '10px',
    border: '1px solid var(--divider)',
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    textAlign: 'center',
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h2 style={{ textAlign: 'center', marginBottom: '32px', fontFamily: 'Georgia, serif' }}>Welcome to Buildy</h2>

        {error && <div style={errorStyle}>❌ {error}</div>}

        <form onSubmit={handleLogin} style={formStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
              autoComplete="email"
              onMouseEnter={e => (e.target.style.borderColor = 'var(--primary-main)')}
              onMouseLeave={e => (e.target.style.borderColor = 'var(--divider)')}
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyle}
              autoComplete="current-password"
              onMouseEnter={e => (e.target.style.borderColor = 'var(--primary-main)')}
              onMouseLeave={e => (e.target.style.borderColor = 'var(--divider)')}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...submitButtonStyle,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
              width: '100%',
            }}
            onMouseEnter={e => !loading && (e.target.style.backgroundColor = 'var(--primary-light)') && (e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)')}
            onMouseLeave={e => (e.target.style.backgroundColor = 'var(--primary-main)') && (e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)')}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={demoStyle}>
          <strong>Demo Account</strong>
          <div style={{ marginTop: '8px', fontFamily: 'monospace', fontSize: '0.75rem', opacity: 0.8 }}>
            john@example.com<br />
            hashed_password_123
          </div>
        </div>
      </div>
    </div>
  );
}
