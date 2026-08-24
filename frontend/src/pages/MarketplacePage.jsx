import { useState, useEffect } from 'react';
import { apiClient } from '../api/client';
import { Icon } from '../components/Icon';

export function MarketplacePage() {
  const [professionals, setProfessionals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      console.log('🔄 Fetching marketplace data...');
      try {
        console.log('Fetching professionals from http://localhost:3000/professionals');
        const profsData = await apiClient.get('/professionals');
        console.log('✅ Professionals loaded:', profsData);

        console.log('Fetching categories from http://localhost:3000/categories');
        const catsData = await apiClient.get('/categories');
        console.log('✅ Categories loaded:', catsData);

        setProfessionals(profsData || []);
        setCategories(catsData || []);
      } catch (error) {
        console.error('❌ Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = selectedCategory
    ? professionals.filter(p => p.categories.includes(selectedCategory))
    : professionals;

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
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
    flex: 1,
  };

  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '14px',
    backgroundColor: 'var(--bg-paper)',
    overflow: 'hidden',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    boxShadow: '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)',
  };

  const cardHoverStyle = {
    boxShadow: '0 2px 6px rgba(20, 24, 18, 0.08), 0 8px 20px rgba(20, 24, 18, 0.08)',
  };

  const cardImageStyle = {
    width: '100%',
    height: '160px',
    backgroundColor: 'var(--bg-default)',
    objectFit: 'cover',
  };

  const cardContentStyle = {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  };

  const ratingStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    marginBottom: '8px',
    fontWeight: '400',
  };

  const descriptionStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    marginBottom: '12px',
    flex: 1,
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
  };

  const areaStyle = {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    marginBottom: '12px',
  };

  const linkButtonStyle = {
    display: 'inline-block',
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    alignSelf: 'flex-start',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
  };

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading professionals...</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1>Browse Professionals</h1>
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
          {filtered.length} professional{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div style={gridStyle}>
        {filtered.map(prof => (
          <div
            key={prof.id}
            style={cardStyle}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = cardHoverStyle.boxShadow;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)';
            }}
          >
            <img src={prof.profileImage} alt={prof.businessName} style={cardImageStyle} />
            <div style={cardContentStyle}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '1rem', fontWeight: '600' }}>{prof.businessName}</h3>
              <div style={{ ...ratingStyle, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Icon name="star" size={14} color="var(--primary-main)" />
                {prof.rating.toFixed(1)} • {prof.completedJobs} jobs
              </div>
              <p style={descriptionStyle}>{prof.description}</p>
              <div style={{ ...areaStyle, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Icon name="mapPin" size={14} color="var(--text-secondary)" />
                {prof.serviceAreas.join(', ')}
              </div>
              <a
                href={`/professional/${prof.id}`}
                style={linkButtonStyle}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--primary-light)';
                  e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = 'var(--primary-main)';
                  e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
                }}
              >
                View Profile
              </a>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
          <p>No professionals found in this category.</p>
        </div>
      )}
    </div>
  );
}
