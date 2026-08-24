export function LoadingSpinner({ size = 24, color = 'var(--primary-main)' }) {
  const containerStyle = {
    display: 'inline-block',
    width: size,
    height: size,
  };

  const spinnerStyle = {
    width: '100%',
    height: '100%',
    border: `3px solid rgba(58, 90, 64, 0.1)`,
    borderTop: `3px solid ${color}`,
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  };

  return (
    <>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={containerStyle}>
        <div style={spinnerStyle} />
      </div>
    </>
  );
}
