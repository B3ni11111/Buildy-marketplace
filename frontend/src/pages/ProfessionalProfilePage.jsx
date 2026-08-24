import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';
import { Icon } from '../components/Icon';

export function ProfessionalProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUserRole } = useUser();
  const [professional, setProfessional] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: 'General',
    description: '',
    budgetMin: '',
    budgetMax: '',
    urgency: 'Medium',
    preferredDate: '',
    location: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await apiClient.post('/personal-requests', {
        professionalId: id,
        professionalName: professional.businessName,
        title: formData.title || 'Personal Request',
        category: formData.category,
        description: formData.description,
        budgetMin: formData.budgetMin,
        budgetMax: formData.budgetMax,
        urgency: formData.urgency,
        preferredDate: formData.preferredDate,
        location: formData.location,
        message: formData.description,
      });

      setTimeout(() => {
        navigate('/messages');
      }, 500);
    } catch (error) {
      console.error('Error sending request:', error);
      alert('Failed to send request. Please try again.');
    } finally {
      setSubmitting(false);
      setShowRequestForm(false);
      setFormData({
        title: '',
        category: 'General',
        description: '',
        budgetMin: '',
        budgetMax: '',
        urgency: 'Medium',
        preferredDate: '',
        location: '',
      });
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profData, reviewsData] = await Promise.all([
          apiClient.get(`/professionals/${id}`),
          apiClient.get(`/reviews/professional/${id}`),
        ]);
        setProfessional(profData);
        setReviews(reviewsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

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
  };

  const detailsStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    marginTop: '8px',
    lineHeight: '1.6',
  };

  const reviewsContainerStyle = {
    flex: 1,
    overflowY: 'auto',
  };

  const reviewsHeaderStyle = {
    marginBottom: '16px',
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

  const backButtonStyle = {
    display: 'inline-block',
    marginTop: '16px',
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--bg-paper)',
    color: 'var(--primary-main)',
    textDecoration: 'none',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontWeight: '600',
    border: '1px solid var(--divider)',
    transition: 'all 0.2s ease',
  };

  const sendRequestButtonStyle = {
    display: 'inline-block',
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
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  };

  const modalStyle = {
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '14px',
    padding: '32px',
    maxWidth: '500px',
    width: '90%',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
  };

  const formGroupStyle = {
    marginBottom: '16px',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    marginBottom: '8px',
    color: 'var(--text-primary)',
  };

  const textareaStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid var(--divider)',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    fontFamily: 'var(--sans)',
    resize: 'vertical',
    minHeight: '120px',
    boxSizing: 'border-box',
  };

  const buttonGroupStyle = {
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
    marginTop: '24px',
  };

  const cancelButtonStyle = {
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
    borderRadius: '10px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  };

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading professional profile...</p>
      </div>
    );
  }

  if (!professional) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Professional not found</p>
        <a href="/marketplace" style={backButtonStyle}>
          ← Back to Marketplace
        </a>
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
            <h1 style={{ margin: 0 }}>{professional.businessName}</h1>
            {currentUserRole === 'customer' && (
              <button
                onClick={() => setShowRequestForm(true)}
                style={sendRequestButtonStyle}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--primary-light)';
                  e.target.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = 'var(--primary-main)';
                  e.target.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)';
                }}
              >
                Send Personal Request
              </button>
            )}
          </div>
          <div style={ratingStyle}>
            ⭐ {professional.rating.toFixed(1)} • {professional.completedJobs} completed jobs
          </div>
          <p style={{ margin: '0 0 12px 0', color: 'var(--text-light)' }}>{professional.description}</p>
          <div style={detailsStyle}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Icon name="mapPin" size={16} color="var(--text-secondary)" />
              {professional.serviceAreas.join(', ')}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Icon name="clock" size={16} color="var(--text-secondary)" />
              {professional.workingHours.start} – {professional.workingHours.end}
            </div>
            {professional.verified && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icon name="check" size={16} color="var(--primary-main)" />
                Verified Professional
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={reviewsContainerStyle}>
        <h2 style={reviewsHeaderStyle}>Reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <p style={{ color: 'var(--text-light)' }}>No reviews yet</p>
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

      <a
        href="/marketplace"
        style={backButtonStyle}
        onMouseEnter={e => {
          e.target.style.backgroundColor = 'var(--bg-default)';
          e.target.style.borderColor = 'var(--primary-main)';
        }}
        onMouseLeave={e => {
          e.target.style.backgroundColor = 'var(--bg-paper)';
          e.target.style.borderColor = 'var(--divider)';
        }}
      >
        ← Back to Marketplace
      </a>

      {/* Personal Request Modal */}
      {showRequestForm && currentUserRole === 'customer' && (
        <div style={modalOverlayStyle} onClick={() => setShowRequestForm(false)}>
          <div style={{ ...modalStyle, maxWidth: '600px', maxHeight: '90vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'Georgia, serif', fontSize: '1.5rem' }}>Send Personal Request</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.875rem' }}>
              Create a detailed request for {professional.businessName}. Only they will see this card.
            </p>

            <form onSubmit={handleSendRequest}>
              {/* Title */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Request Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="e.g., Kitchen Renovation, Electrical Inspection"
                  style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                  required
                />
              </div>

              {/* Category */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Service Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                >
                  <option>General</option>
                  <option>Plumbing</option>
                  <option>Electrical</option>
                  <option>Carpentry</option>
                  <option>Painting</option>
                  <option>Cleaning</option>
                  <option>HVAC</option>
                </select>
              </div>

              {/* Description */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Project Details *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Describe your project in detail. What needs to be done? Any specific requirements?"
                  style={textareaStyle}
                  required
                />
              </div>

              {/* Budget */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Min Budget (₪)</label>
                  <input
                    type="number"
                    name="budgetMin"
                    value={formData.budgetMin}
                    onChange={handleFormChange}
                    placeholder="500"
                    style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Max Budget (₪)</label>
                  <input
                    type="number"
                    name="budgetMax"
                    value={formData.budgetMax}
                    onChange={handleFormChange}
                    placeholder="2000"
                    style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                  />
                </div>
              </div>

              {/* Urgency */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Urgency Level</label>
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleFormChange}
                  style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>

              {/* Date */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Preferred Start Date</label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleFormChange}
                  style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                />
              </div>

              {/* Location */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleFormChange}
                  placeholder="Your address or neighborhood"
                  style={{ ...textareaStyle, minHeight: 'auto', padding: '12px 16px' }}
                />
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '20px', padding: '12px', backgroundColor: 'var(--bg-default)', borderRadius: '8px', borderLeft: '3px solid var(--primary-main)' }}>
                This will create a private card with {professional.businessName} that only you two can see.
              </div>

              <div style={buttonGroupStyle}>
                <button
                  type="button"
                  onClick={() => setShowRequestForm(false)}
                  style={cancelButtonStyle}
                  onMouseEnter={e => e.target.style.backgroundColor = 'var(--divider)'}
                  onMouseLeave={e => e.target.style.backgroundColor = 'var(--bg-default)'}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !formData.title.trim() || !formData.description.trim()}
                  style={{
                    ...sendRequestButtonStyle,
                    opacity: submitting || !formData.title.trim() || !formData.description.trim() ? 0.6 : 1,
                    cursor: submitting || !formData.title.trim() || !formData.description.trim() ? 'not-allowed' : 'pointer',
                  }}
                  onMouseEnter={e => !submitting && !e.currentTarget.disabled && (e.currentTarget.style.backgroundColor = 'var(--primary-light)') && (e.currentTarget.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--primary-main)') && (e.currentTarget.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)')}
                >
                  {submitting ? 'Creating Card...' : 'Send Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
