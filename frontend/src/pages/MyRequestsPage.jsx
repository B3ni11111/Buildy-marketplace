import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';
import { Icon } from '../components/Icon';

export function MyRequestsPage() {
  const { currentUser, currentUserRole } = useUser();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsData, catsData] = await Promise.all([
          apiClient.get(`/service-requests/customer/${currentUser.id}`),
          apiClient.get('/categories'),
        ]);

        setRequests(requestsData || []);
        setCategories(catsData || []);
      } catch (error) {
        console.error('Error loading requests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser.id]);

  const getCategoryName = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : 'Unknown';
  };

  const getCategoryIcon = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.icon : 'briefcase';
  };

  const getStatusColor = (status) => {
    const colors = {
      draft: '#gray',
      submitted: '#blue',
      sent: '#blue',
      viewed: '#blue',
      accepted: '#green',
      rejected: '#red',
      counter_proposal: '#yellow',
      customer_confirmed: '#green',
      connected: '#green',
      scheduled: '#purple',
      in_progress: '#purple',
      completed: '#green',
      reviewed: '#green',
    };
    return colors[status] || '#gray';
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '32px',
    maxWidth: '960px',
    margin: '0 auto',
    flex: 1,
    backgroundColor: 'var(--bg-default)',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  };

  const createButtonStyle = {
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '0.875rem',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
    transition: 'all 0.2s ease',
  };

  const requestCardStyle = {
    border: 'none',
    borderRadius: '14px',
    padding: '20px',
    marginBottom: '16px',
    transition: 'all 0.2s ease',
    backgroundColor: 'var(--bg-paper)',
    boxShadow: '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)',
  };

  const requestCardHoverStyle = {
    boxShadow: '0 2px 6px rgba(20, 24, 18, 0.08), 0 8px 20px rgba(20, 24, 18, 0.08)',
  };

  const statusBadgeStyle = (status) => ({
    display: 'inline-block',
    padding: '6px 14px',
    borderRadius: '10px',
    fontSize: '0.75rem',
    fontWeight: '600',
    backgroundColor: status === 'accepted' || status === 'connected' ? '#D1F4E8' :
                     status === 'rejected' ? '#FEE8E8' :
                     status === 'submitted' || status === 'sent' ? '#E8F0F7' : '#F3F3F0',
    color: status === 'accepted' || status === 'connected' ? '#065F46' :
           status === 'rejected' ? '#7F1D1D' :
           status === 'submitted' || status === 'sent' ? '#0C4A6E' : '#5B6660',
  });

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading your requests...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <div>
          <h2 style={{ fontFamily: 'Georgia, serif', marginBottom: '8px' }}>My Service Requests</h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.875rem' }}>
            {requests.length} request{requests.length !== 1 ? 's' : ''}
          </p>
        </div>
        <a
          href="/create-request"
          style={createButtonStyle}
          onMouseEnter={e => {
            e.target.style.backgroundColor = 'var(--primary-light)';
            e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
          }}
          onMouseLeave={e => {
            e.target.style.backgroundColor = 'var(--primary-main)';
            e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
          }}
        >
          + New Request
        </a>
      </div>

      {requests.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: 'var(--text-secondary)',
        }}>
          <p style={{ fontSize: '1rem', marginBottom: '24px' }}>No service requests yet</p>
          <a
            href="/create-request"
            style={createButtonStyle}
            onMouseEnter={e => {
              e.target.style.backgroundColor = 'var(--primary-light)';
              e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
            }}
            onMouseLeave={e => {
              e.target.style.backgroundColor = 'var(--primary-main)';
              e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
            }}
          >
            Create Your First Request
          </a>
        </div>
      ) : (
        <div>
          {requests.map(request => (
            <div
              key={request.id}
              style={requestCardStyle}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = requestCardHoverStyle.boxShadow;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)';
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <Icon name={getCategoryIcon(request.category)} size={18} color="var(--primary-main)" />
                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '600' }}>
                      {getCategoryName(request.category)}
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 8px 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    {request.description}
                  </p>
                </div>
                <div style={statusBadgeStyle(request.status)}>
                  {request.status.replace(/_/g, ' ').toUpperCase()}
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '12px',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                marginTop: '12px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="mapPin" size={14} color="var(--text-secondary)" />
                  {request.city}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="calendar" size={14} color="var(--text-secondary)" />
                  {new Date(request.preferredDate).toLocaleDateString()}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="clock" size={14} color="var(--text-secondary)" />
                  {request.preferredTime}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Icon name="dollarSign" size={14} color="var(--text-secondary)" />
                  ₪{request.budgetMin} - ₪{request.budgetMax}
                </div>
              </div>

              {request.status === 'accepted' && (
                <div style={{
                  marginTop: '12px',
                  padding: '12px 16px',
                  backgroundColor: '#D1F4E8',
                  borderRadius: '10px',
                  fontSize: '0.875rem',
                  color: '#065F46',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <Icon name="check" size={16} color="#065F46" />
                  Professional {request.acceptedBy} has accepted your request
                </div>
              )}

              {request.status === 'connected' && (
                <div style={{
                  marginTop: '12px',
                  padding: '12px 16px',
                  backgroundColor: '#D1F4E8',
                  borderRadius: '10px',
                  fontSize: '0.875rem',
                  color: '#065F46',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <Icon name="check" size={16} color="#065F46" />
                  Connected with professional. Ready to proceed!
                </div>
              )}

              {request.status === 'rejected' && (
                <div style={{
                  marginTop: '12px',
                  padding: '12px 16px',
                  backgroundColor: '#FEE8E8',
                  borderRadius: '10px',
                  fontSize: '0.875rem',
                  color: '#7F1D1D',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}>
                  <span style={{ fontSize: '1rem' }}>✕</span>
                  Professional declined. Try sending to another professional.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
