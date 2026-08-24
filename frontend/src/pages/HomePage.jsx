import { useUser } from '../context/UserContext';

export function HomePage() {
  const { currentUserRole } = useUser();

  const containerStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 32px',
    maxWidth: '640px',
    margin: '0 auto',
    textAlign: 'center',
    backgroundColor: 'var(--bg-default)',
  };

  const heroStyle = {
    marginBottom: '48px',
  };

  const titleStyle = {
    fontFamily: 'Georgia, "Iowan Old Style", "Palatino Linotype", serif',
    fontSize: '2.5rem',
    fontWeight: '600',
    marginBottom: '24px',
    color: 'var(--primary-main)',
    letterSpacing: '-0.01em',
    lineHeight: '1.2',
  };

  const subtitleStyle = {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    marginBottom: '48px',
    lineHeight: '1.6',
    letterSpacing: '0.0125em',
  };

  const buttonsStyle = {
    display: 'flex',
    gap: '16px',
    flexDirection: 'column',
  };

  const buttonStyle = {
    padding: '0.6em 1.2em',
    fontSize: '1rem',
    fontWeight: '600',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'all 0.2s ease',
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
  };

  const primaryButtonHoverStyle = {
    ...primaryButtonStyle,
    backgroundColor: 'var(--primary-light)',
    boxShadow: '0 4px 16px rgba(58, 90, 64, 0.16)',
    transform: 'translateY(-1px)',
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: 'var(--bg-paper)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
  };

  const secondaryButtonHoverStyle = {
    ...secondaryButtonStyle,
    boxShadow: '0 2px 8px rgba(20, 24, 18, 0.05)',
  };

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h2 style={titleStyle}>Buildy</h2>
        <p style={subtitleStyle}>
          Find and connect with trusted professionals for all your home service needs. Fast, transparent, and reliable.
        </p>
      </div>

      <div style={buttonsStyle}>
        {currentUserRole === 'customer' && (
          <>
            <a
              href="/create-request"
              style={primaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, primaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, primaryButtonStyle)}
            >
              Post a Request
            </a>
            <a
              href="/marketplace"
              style={secondaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, secondaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, secondaryButtonStyle)}
            >
              Browse Professionals
            </a>
          </>
        )}
        {currentUserRole === 'professional' && (
          <>
            <a
              href="/browse-requests"
              style={primaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, primaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, primaryButtonStyle)}
            >
              View Available Requests
            </a>
            <a
              href="/my-profile"
              style={secondaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, secondaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, secondaryButtonStyle)}
            >
              My Profile
            </a>
          </>
        )}
        {currentUserRole === 'admin' && (
          <>
            <a
              href="/my-requests"
              style={primaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, primaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, primaryButtonStyle)}
            >
              View All Requests
            </a>
            <a
              href="/marketplace"
              style={secondaryButtonStyle}
              onMouseEnter={e => Object.assign(e.target.style, secondaryButtonHoverStyle)}
              onMouseLeave={e => Object.assign(e.target.style, secondaryButtonStyle)}
            >
              Browse Professionals
            </a>
          </>
        )}
      </div>
    </div>
  );
}
