import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { apiClient } from '../api/client';
import { Icon } from '../components/Icon';

export function MyProfilePage() {
  const { currentUser } = useUser();
  const [professional, setProfessional] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch the current professional's profile
        const profData = await apiClient.get(`/professionals/${currentUser.id}`);
        setProfessional(profData);

        // Fetch reviews for this professional
        const reviewsData = await apiClient.get(`/reviews/professional/${currentUser.id}`);
        setReviews(reviewsData || []);
      } catch (error) {
        console.error('Error loading profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [currentUser.id]);

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    padding: '32px',
    maxWidth: '960px',
    margin: '0 auto',
    width: '100%',
    backgroundColor: 'var(--bg-default)',
  };

  const coverStyle = {
    width: '100%',
    height: '240px',
    backgroundColor: 'var(--bg-default)',
    borderRadius: '14px',
    objectFit: 'cover',
    marginBottom: '32px',
  };

  const headerStyle = {
    display: 'flex',
    gap: '24px',
    marginBottom: '32px',
    paddingBottom: '24px',
    borderBottom: '1px solid var(--divider)',
  };

  const profileImageStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '14px',
    backgroundColor: 'var(--bg-default)',
    objectFit: 'cover',
    flexShrink: 0,
  };

  const infoStyle = {
    flex: 1,
  };

  const ratingStyle = {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    marginBottom: '16px',
    fontWeight: '400',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const detailsStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    marginTop: '8px',
    lineHeight: '1.6',
  };

  const sectionStyle = {
    marginBottom: '32px',
  };

  const sectionTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '16px',
    color: 'var(--text-primary)',
    fontFamily: 'Georgia, serif',
  };

  const reviewsContainerStyle = {
    flex: 1,
    overflowY: 'auto',
  };

  const reviewStyle = {
    borderRadius: '14px',
    border: 'none',
    padding: '16px',
    marginBottom: '12px',
    backgroundColor: 'var(--bg-paper)',
    boxShadow: '0 1px 3px rgba(20, 24, 18, 0.05), 0 4px 12px rgba(20, 24, 18, 0.06)',
  };

  const reviewHeaderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
    fontSize: '0.875rem',
    fontWeight: '500',
  };

  const reviewCommentStyle = {
    color: 'var(--text-primary)',
    lineHeight: '1.6',
    fontSize: '0.875rem',
  };

  const badgeStyle = {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '0.75rem',
    fontWeight: '600',
    backgroundColor: '#D1F4E8',
    color: '#065F46',
  };

  const editButtonStyle = {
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

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!professional) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Unable to load profile</p>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <img src={professional.coverImage} alt="Cover" style={coverStyle} />

      <div style={headerStyle}>
        <img src={professional.profileImage} alt={professional.businessName} style={profileImageStyle} />
        <div style={infoStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <h1 style={{ margin: '0 0 8px 0' }}>{professional.businessName}</h1>
            <button
              style={editButtonStyle}
              onMouseEnter={e => {
                e.target.style.backgroundColor = 'var(--primary-light)';
                e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'var(--primary-main)';
                e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
              }}
            >
              Edit Profile
            </button>
          </div>

          <div style={ratingStyle}>
            <Icon name="star" size={16} color="var(--primary-main)" />
            {professional.rating.toFixed(1)} • {professional.completedJobs} completed jobs
          </div>

          <p style={{ margin: '0 0 12px 0', color: 'var(--text-secondary)' }}>{professional.description}</p>

          <div style={detailsStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Icon name="mapPin" size={16} color="var(--text-secondary)" />
              {professional.serviceAreas.join(', ')}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Icon name="clock" size={16} color="var(--text-secondary)" />
              {professional.workingHours.start} – {professional.workingHours.end}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Icon name="dollarSign" size={16} color="var(--text-secondary)" />
              ₪{professional.hourlyRate}/hour
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Icon name="briefcase" size={16} color="var(--text-secondary)" />
              Response time: {professional.responseTime}
            </div>
            {professional.verified && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                <Icon name="check" size={16} color="var(--primary-main)" />
                <span style={badgeStyle}>Verified Professional</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Quick Stats</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '16px',
        }}>
          <div style={{
            backgroundColor: 'var(--bg-paper)',
            padding: '16px',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary-main)', marginBottom: '4px' }}>
              {professional.rating.toFixed(1)}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Average Rating</div>
          </div>
          <div style={{
            backgroundColor: 'var(--bg-paper)',
            padding: '16px',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary-main)', marginBottom: '4px' }}>
              {professional.completedJobs}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Jobs Completed</div>
          </div>
          <div style={{
            backgroundColor: 'var(--bg-paper)',
            padding: '16px',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--primary-main)', marginBottom: '4px' }}>
              ₪{professional.hourlyRate}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Per Hour</div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Reviews ({reviews.length})</h2>
        <div style={reviewsContainerStyle}>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No reviews yet. Complete your first job to get reviews!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} style={reviewStyle}>
                <div style={reviewHeaderStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Icon name="star" size={14} color="var(--primary-main)" />
                    <span>{review.rating}/5</span>
                  </div>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p style={reviewCommentStyle}>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Services Section */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Services Offered</h2>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          {professional.categories && professional.categories.map(cat => (
            <div
              key={cat}
              style={{
                padding: '8px 16px',
                backgroundColor: 'var(--bg-paper)',
                border: '1px solid var(--divider)',
                borderRadius: '10px',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: 'var(--text-primary)',
              }}
            >
              {cat}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
