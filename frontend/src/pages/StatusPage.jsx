import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';

export function StatusPage() {
  const [status, setStatus] = useState({
    backend: 'checking...',
    professionals: null,
    categories: null,
    error: null,
  });

  useEffect(() => {
    const checkStatus = async () => {
      try {
        console.log('🔍 Checking backend...');

        // Test categories endpoint
        console.log('Testing /categories...');
        const cats = await apiClient.get('/categories');
        console.log('Categories response:', cats);

        // Test professionals endpoint
        console.log('Testing /professionals...');
        const profs = await apiClient.get('/professionals');
        console.log('Professionals response:', profs);

        setStatus({
          backend: '✅ Connected',
          professionals: profs?.length || 0,
          categories: cats?.length || 0,
          error: null,
        });
      } catch (error) {
        console.error('Status check error:', error);
        setStatus({
          backend: '❌ Failed',
          professionals: null,
          categories: null,
          error: error.message,
        });
      }
    };

    checkStatus();
  }, []);

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '32px',
    maxWidth: '600px',
    margin: '0 auto',
    gap: '16px',
  };

  const itemStyle = {
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: 'var(--bg-light)',
    border: '1px solid var(--border)',
  };

  return (
    <div style={containerStyle}>
      <h1>🔍 System Status</h1>

      <div style={itemStyle}>
        <strong>Backend Connection:</strong> {status.backend}
      </div>

      {status.professionals !== null && (
        <div style={itemStyle}>
          <strong>Professionals Loaded:</strong> {status.professionals} found
        </div>
      )}

      {status.categories !== null && (
        <div style={itemStyle}>
          <strong>Categories Loaded:</strong> {status.categories} found
        </div>
      )}

      {status.error && (
        <div style={{ ...itemStyle, backgroundColor: '#fee', borderColor: '#fcc' }}>
          <strong>❌ Error:</strong> {status.error}
        </div>
      )}

      <div style={{ ...itemStyle, backgroundColor: '#f0f9ff', fontSize: '12px', fontFamily: 'monospace' }}>
        <strong>Debug Info:</strong>
        <pre style={{ margin: '8px 0 0 0', whiteSpace: 'pre-wrap' }}>
Backend URL: http://localhost:3000
Frontend URL: http://localhost:5174
Check console for detailed logs
        </pre>
      </div>

      <a href="/marketplace" style={{
        padding: '10px 16px',
        backgroundColor: 'var(--accent)',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '6px',
        textAlign: 'center',
        fontWeight: '500',
      }}>
        Go to Marketplace
      </a>
    </div>
  );
}
