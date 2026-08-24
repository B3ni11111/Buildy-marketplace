import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { GuidedSearchPage } from './pages/GuidedSearchPage';
import { ProfessionalProfilePage } from './pages/ProfessionalProfilePage';
import { CreateRequestPage } from './pages/CreateRequestPage';
import { MyRequestsPage } from './pages/MyRequestsPage';
import { ProfessionalDashboardPage } from './pages/ProfessionalDashboardPage';
import { MyProfilePage } from './pages/MyProfilePage';
import { BrowseRequestsPage } from './pages/BrowseRequestsPage';
import { MessagesPage } from './pages/MessagesPage';
import { useUser } from './context/UserContext';
import { Icon } from './components/Icon';
import './App.css';

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '1.5rem 2rem',
  borderBottom: '1px solid var(--divider)',
  backgroundColor: 'var(--bg-paper)',
  height: '70px',
};

const navBrandStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  color: 'var(--primary-main)',
  textDecoration: 'none',
  fontFamily: 'Georgia, serif',
};

const navLinksStyle = {
  display: 'flex',
  gap: '24px',
};

const navLinkStyle = {
  color: 'var(--text-secondary)',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: '500',
  transition: 'color 0.2s ease',
};

const contentStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
};

function App() {
  const { currentUser, currentUserRole, switchRole } = useUser();
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const userMenuStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const userButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px',
    borderRadius: '8px',
    border: '1px solid var(--divider)',
    backgroundColor: 'var(--bg-paper)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '0.875rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
  };

  const roleSwitcherStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '8px',
    backgroundColor: 'var(--bg-paper)',
    border: '1px solid var(--divider)',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(20, 24, 18, 0.1)',
    zIndex: 1000,
    minWidth: '180px',
  };

  const roleOptionStyle = {
    padding: '12px 16px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    color: 'var(--text-primary)',
    transition: 'background-color 0.2s',
    borderBottom: '1px solid var(--divider)',
  };

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <nav style={navStyle}>
          <a href="/" style={navBrandStyle}>
            buildy
          </a>
          <div style={navLinksStyle}>
            {currentUserRole === 'customer' && (
              <>
                <a href="/marketplace" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  Find Professionals
                </a>
                <a href="/create-request" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  Post Request
                </a>
                <a href="/my-requests" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  My Requests
                </a>
              </>
            )}
            {currentUserRole === 'professional' && (
              <>
                <a href="/browse-requests" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  Available Requests
                </a>
                <a href="/my-profile" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  My Profile
                </a>
              </>
            )}
            {currentUserRole === 'admin' && (
              <>
                <a href="/marketplace" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  Professionals
                </a>
                <a href="/my-requests" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                  All Requests
                </a>
              </>
            )}
            <a href="/messages" style={navLinkStyle} onMouseEnter={e => e.target.style.color = '#3A5A40'} onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
              Messages
            </a>
          </div>

          <div style={userMenuStyle}>
            <button
              style={userButtonStyle}
              onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-default)'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--bg-paper)'}
            >
              <span>{currentUser?.name}</span>
              <Icon name="chevronDown" size={16} color="var(--text-secondary)" />
            </button>

            {showRoleSwitcher && (
              <div style={roleSwitcherStyle}>
                <div
                  style={{
                    ...roleOptionStyle,
                    backgroundColor: currentUserRole === 'customer' ? 'var(--bg-default)' : 'transparent',
                    borderBottom: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onClick={() => {
                    switchRole('customer');
                    setShowRoleSwitcher(false);
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-default)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = currentUserRole === 'customer' ? 'var(--bg-default)' : 'transparent'}
                >
                  <Icon name="user" size={16} color="var(--primary-main)" />
                  Customer
                </div>
                <div
                  style={{
                    ...roleOptionStyle,
                    backgroundColor: currentUserRole === 'professional' ? 'var(--bg-default)' : 'transparent',
                    borderBottom: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onClick={() => {
                    switchRole('professional');
                    setShowRoleSwitcher(false);
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-default)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = currentUserRole === 'professional' ? 'var(--bg-default)' : 'transparent'}
                >
                  <Icon name="hammer" size={16} color="var(--primary-main)" />
                  Professional
                </div>
                <div
                  style={{
                    ...roleOptionStyle,
                    backgroundColor: currentUserRole === 'admin' ? 'var(--bg-default)' : 'transparent',
                    borderBottom: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                  onClick={() => {
                    switchRole('admin');
                    setShowRoleSwitcher(false);
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-default)'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = currentUserRole === 'admin' ? 'var(--bg-default)' : 'transparent'}
                >
                  <Icon name="settings" size={16} color="var(--primary-main)" />
                  Admin
                </div>
              </div>
            )}
          </div>
        </nav>

        <div style={contentStyle}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/marketplace" element={<GuidedSearchPage />} />
            <Route path="/professional/:id" element={<ProfessionalProfilePage />} />
            <Route path="/create-request" element={currentUserRole === 'customer' ? <CreateRequestPage /> : <Navigate to="/" />} />
            <Route path="/my-requests" element={<MyRequestsPage />} />
            <Route path="/browse-requests" element={currentUserRole === 'professional' ? <BrowseRequestsPage /> : <Navigate to="/" />} />
            <Route path="/my-profile" element={currentUserRole === 'professional' ? <MyProfilePage /> : <Navigate to="/" />} />
            <Route path="/professional-dashboard" element={currentUserRole === 'professional' ? <ProfessionalDashboardPage /> : <Navigate to="/" />} />
            <Route path="/messages" element={<MessagesPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
