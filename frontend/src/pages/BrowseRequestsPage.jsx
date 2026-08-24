import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { Icon } from '../components/Icon';

export function BrowseRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsData, catsData] = await Promise.all([
          apiClient.get('/service-requests'),
          apiClient.get('/categories'),
        ]);

        // Filter only public requests
        const publicRequests = (requestsData || []).filter(r => r.isPublic && r.status === 'open');
        setRequests(publicRequests);
        setCategories(catsData || []);
      } catch (error) {
        console.error('Error loading requests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = selectedCategory
    ? requests.filter(r => r.category === selectedCategory)
    : requests;

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: '32px',
    backgroundColor: 'var(--bg-default)',
  };

  const headerStyle = {
    marginBottom: '32px',
  };

  const filterStyle = {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px',
    flex: 1,
  };

  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '14px',
    backgroundColor: 'var(--bg-paper)',
    padding: '24px',
    overflow: 'hidden',
    transition: 'all 0.2s ease',
    boxShadow: '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)',
  };

  const cardHoverStyle = {
    boxShadow: '0 2px 6px rgba(20, 24, 18, 0.08), 0 8px 20px rgba(20, 24, 18, 0.08)',
  };

  const titleStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '8px',
    color: 'var(--text-primary)',
  };

  const descriptionStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    marginBottom: '16px',
    lineHeight: '1.5',
  };

  const metaStyle = {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const badgeStyle = (urgency) => ({
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
    backgroundColor:
      urgency === 'high' ? '#FEE8E8' :
      urgency === 'medium' ? '#E8F0F7' : '#F3F3F0',
    color:
      urgency === 'high' ? '#7F1D1D' :
      urgency === 'medium' ? '#0C4A6E' : '#5B6660',
  });

  const budgetStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--primary-main)',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  const buttonStyle = {
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
    alignSelf: 'flex-start',
  };

  const getCategoryIcon = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.icon : 'briefcase';
  };

  const getCategoryName = (categoryId) => {
    const cat = categories.find(c => c.id === categoryId);
    return cat ? cat.name : 'Unknown';
  };

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading available requests...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={{ fontFamily: 'Georgia, serif', marginBottom: '8px' }}>Available Service Requests</h2>
        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.875rem' }}>
          Browse and respond to customer requests
        </p>
      </div>

      <div style={filterStyle}>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            padding: '14px 16px',
            borderRadius: '10px',
            border: '1px solid var(--divider)',
            backgroundColor: 'var(--bg-paper)',
            color: 'var(--text-primary)',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'border-color 0.2s ease',
          }}
        >
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          {filtered.length} request{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div style={gridStyle}>
        {filtered.map(request => (
          <div
            key={request.id}
            style={cardStyle}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = cardHoverStyle.boxShadow;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Icon name={getCategoryIcon(request.category)} size={18} color="var(--primary-main)" />
              <h3 style={titleStyle}>{getCategoryName(request.category)}</h3>
            </div>

            <p style={descriptionStyle}>{request.description}</p>

            <div style={metaStyle}>
              <Icon name="mapPin" size={14} color="var(--text-secondary)" />
              {request.city}
            </div>

            <div style={metaStyle}>
              <Icon name="calendar" size={14} color="var(--text-secondary)" />
              {new Date(request.preferredDate).toLocaleDateString()}
            </div>

            <div style={metaStyle}>
              <Icon name="clock" size={14} color="var(--text-secondary)" />
              {request.preferredTime}
            </div>

            <div style={budgetStyle}>
              <Icon name="dollarSign" size={16} color="var(--primary-main)" />
              ₪{request.budgetMin} - ₪{request.budgetMax}
            </div>

            <div style={{ marginBottom: '16px' }}>
              <span style={badgeStyle(request.urgency)}>
                {request.urgency.toUpperCase()}
              </span>
            </div>

            <a
              href={`/messages?request=${request.id}&customer=${request.customerId}`}
              style={buttonStyle}
              onMouseEnter={e => {
                e.target.style.backgroundColor = 'var(--primary-light)';
                e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'var(--primary-main)';
                e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
              }}
            >
              Send Proposal
            </a>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
          <p>No available requests in this category.</p>
        </div>
      )}
    </div>
  );
}
