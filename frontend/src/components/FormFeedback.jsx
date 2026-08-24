export function FormFeedback({ type, message }) {
  if (!message) return null;

  const containerStyle = {
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '6px',
  };

  const styles = {
    error: {
      ...containerStyle,
      backgroundColor: '#FEE2E2',
      color: '#991B1B',
      border: '1px solid #FECACA',
    },
    success: {
      ...containerStyle,
      backgroundColor: '#D1F4E8',
      color: '#065F46',
      border: '1px solid #6EE7B7',
    },
    warning: {
      ...containerStyle,
      backgroundColor: '#FEF3C7',
      color: '#92400E',
      border: '1px solid #FCD34D',
    },
    info: {
      ...containerStyle,
      backgroundColor: '#EFF6FF',
      color: '#0C2340',
      border: '1px solid #BFDBFE',
    },
  };

  const iconMap = {
    error: '⚠️',
    success: '✅',
    warning: '⚡',
    info: 'ℹ️',
  };

  return (
    <div style={styles[type] || styles.info}>
      <span>{iconMap[type]}</span>
      <span>{message}</span>
    </div>
  );
}
