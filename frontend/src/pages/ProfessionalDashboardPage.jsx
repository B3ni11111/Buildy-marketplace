import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';

export function ProfessionalDashboardPage() {
  const { currentUser } = useUser();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsData, catsData] = await Promise.all([
          apiClient.get('/service-requests'),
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
  }, [navigate]);

  const handleAccept = async (requestId) => {
    setActionLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await apiClient.put(`/service-requests/${requestId}/accept`, {
        professionalId: user.id,
      });
      // Refresh requests
      const requestsData = await apiClient.get('/service-requests');
      setRequests(requestsData || []);
      setSelectedRequest(null);
    } catch (error) {
      console.error('Error accepting request:', error);
      alert('Failed to accept request');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (requestId) => {
    setActionLoading(true);
    try {
      await apiClient.put(`/service-requests/${requestId}/reject`, {});
      // Refresh requests
      const requestsData = await apiClient.get('/service-requests');
      setRequests(requestsData || []);
      setSelectedRequest(null);
    } catch (error) {
      console.error('Error rejecting request:', error);
      alert('Failed to reject request');
    } finally {
      setActionLoading(false);
    }
  };

  const getCategoryName = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? `${cat.icon} ${cat.name}` : 'Unknown';
  };

  // Filter requests
  const filteredRequests = requests.filter(r => {
    if (filter === 'all') return r.status === 'sent' || r.status === 'viewed';
    if (filter === 'accepted') return r.status === 'accepted';
    return true;
  });

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '32px',
    maxWidth: '1200px',
    margin: '0 auto',
    flex: 1,
    gap: '20px',
  };

  const headerStyle = {
    marginBottom: '12px',
  };

  const filterButtonsStyle = {
    display: 'flex',
    gap: '8px',
    marginBottom: '20px',
  };

  const filterButtonStyle = (active) => ({
    padding: '8px 16px',
    borderRadius: '6px',
    border: active ? 'none' : '1px solid var(--border)',
    backgroundColor: active ? 'var(--accent)' : 'var(--bg)',
    color: active ? 'white' : 'var(--text)',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  });

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  };

  const requestCardStyle = (selected) => ({
    border: selected ? '2px solid var(--accent)' : '1px solid var(--border)',
    borderRadius: '8px',
    padding: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    backgroundColor: selected ? 'var(--bg-light)' : 'var(--bg)',
  });

  const detailPanelStyle = {
    border: '1px solid var(--border)',
    borderRadius: '8px',
    padding: '20px',
    backgroundColor: 'var(--bg-light)',
  };

  const statusBadgeStyle = (status) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    backgroundColor: status === 'sent' || status === 'viewed' ? '#dbeafe' : '#d1fae5',
    color: status === 'sent' || status === 'viewed' ? '#0c4a6e' : '#065f46',
  });

  const actionButtonStyle = (variant) => ({
    padding: '10px 16px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    flex: 1,
    transition: 'all 0.2s',
    backgroundColor: variant === 'accept' ? '#10b981' : variant === 'reject' ? '#ef4444' : 'var(--bg)',
    color: variant === 'accept' || variant === 'reject' ? 'white' : 'var(--text)',
    borderColor: variant === 'reject' ? '#fca5a5' : undefined,
  });

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading incoming requests...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>Dashboard</h1>
        <p style={{ color: 'var(--text-light)', margin: 0 }}>
          {filteredRequests.length} incoming request{filteredRequests.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div style={filterButtonsStyle}>
        <button
          style={filterButtonStyle(filter === 'all')}
          onClick={() => { setFilter('all'); setSelectedRequest(null); }}
        >
          📩 Incoming
        </button>
        <button
          style={filterButtonStyle(filter === 'accepted')}
          onClick={() => { setFilter('accepted'); setSelectedRequest(null); }}
        >
          ✅ Accepted
        </button>
      </div>

      {filteredRequests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>
          <p>No incoming requests yet</p>
        </div>
      ) : (
        <div style={gridStyle}>
          {/* Requests List */}
          <div>
            {filteredRequests.map(request => (
              <div
                key={request.id}
                style={requestCardStyle(selectedRequest?.id === request.id)}
                onClick={() => setSelectedRequest(request)}
                onMouseEnter={e => {
                  if (selectedRequest?.id !== request.id) {
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
                  }
                }}
                onMouseLeave={e => {
                  if (selectedRequest?.id !== request.id) {
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <strong>{getCategoryName(request.category)}</strong>
                  <div style={statusBadgeStyle(request.status)}>
                    {request.status.toUpperCase()}
                  </div>
                </div>
                <p style={{ margin: '4px 0', color: 'var(--text-light)', fontSize: '13px', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical' }}>
                  {request.description}
                </p>
                <div style={{ fontSize: '12px', color: 'var(--text-light)', marginTop: '8px' }}>
                  💰 ₪{request.budgetMin} - ₪{request.budgetMax}
                </div>
              </div>
            ))}
          </div>

          {/* Request Details */}
          {selectedRequest && (
            <div style={detailPanelStyle}>
              <h2 style={{ margin: '0 0 16px 0' }}>Request Details</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Category</strong>
                  <p style={{ margin: '4px 0' }}>{getCategoryName(selectedRequest.category)}</p>
                </div>

                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Description</strong>
                  <p style={{ margin: '4px 0' }}>{selectedRequest.description}</p>
                </div>

                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Location</strong>
                  <p style={{ margin: '4px 0' }}>
                    {selectedRequest.location}, {selectedRequest.city}
                  </p>
                </div>

                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Preferred Date & Time</strong>
                  <p style={{ margin: '4px 0' }}>
                    {new Date(selectedRequest.preferredDate).toLocaleDateString()} at {selectedRequest.preferredTime}
                  </p>
                </div>

                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Budget</strong>
                  <p style={{ margin: '4px 0' }}>
                    ₪{selectedRequest.budgetMin} - ₪{selectedRequest.budgetMax}
                  </p>
                </div>

                <div>
                  <strong style={{ color: 'var(--text-light)', fontSize: '12px' }}>Urgency</strong>
                  <p style={{ margin: '4px 0', textTransform: 'capitalize' }}>
                    {selectedRequest.urgency}
                  </p>
                </div>

                {selectedRequest.status === 'sent' || selectedRequest.status === 'viewed' ? (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                    <button
                      style={actionButtonStyle('accept')}
                      onClick={() => handleAccept(selectedRequest.id)}
                      disabled={actionLoading}
                    >
                      {actionLoading ? 'Processing...' : '✅ Accept'}
                    </button>
                    <button
                      style={actionButtonStyle('reject')}
                      onClick={() => handleReject(selectedRequest.id)}
                      disabled={actionLoading}
                    >
                      {actionLoading ? 'Processing...' : '❌ Reject'}
                    </button>
                  </div>
                ) : (
                  <div style={{
                    padding: '12px',
                    backgroundColor: '#d1fae5',
                    borderRadius: '6px',
                    color: '#065f46',
                    fontSize: '14px',
                    marginTop: '16px',
                  }}>
                    ✅ You've already responded to this request
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
