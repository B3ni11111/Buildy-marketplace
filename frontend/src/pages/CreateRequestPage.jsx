import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';
import { Icon } from '../components/Icon';
import { FormFeedback } from '../components/FormFeedback';
import { LoadingSpinner } from '../components/LoadingSpinner';

export function CreateRequestPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: '',
    city: '',
    preferredDate: '',
    preferredTime: '',
    urgency: 'medium',
    budgetMin: '',
    budgetMax: '',
  });

  // Validation rules
  const validateField = (name, value) => {
    switch (name) {
      case 'category':
        return !value ? 'Service category is required' : '';
      case 'description':
        return !value ? 'Description is required' : value.length < 10 ? 'Description must be at least 10 characters' : '';
      case 'location':
        return !value ? 'Location is required' : '';
      case 'budgetMin':
      case 'budgetMax':
        if (value && isNaN(value)) return 'Must be a number';
        return '';
      default:
        return '';
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await apiClient.get('/categories');
        setCategories(cats || []);
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Real-time validation
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = validateForm();
    setErrors(newErrors);
    setTouched({
      category: true,
      description: true,
      location: true,
    });

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const requestData = {
        ...formData,
        budgetMin: parseInt(formData.budgetMin) || 0,
        budgetMax: parseInt(formData.budgetMax) || 0,
      };

      const result = await apiClient.post('/service-requests', requestData);
      console.log('Request created:', result);
      setSubmitted(true);
      setTimeout(() => navigate('/my-requests'), 1500);
    } catch (error) {
      console.error('Error creating request:', error);
      setErrors(prev => ({
        ...prev,
        submit: 'Failed to create request. Please try again.',
      }));
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '32px',
    maxWidth: '640px',
    margin: '0 auto',
    flex: 1,
    backgroundColor: 'var(--bg-default)',
  };

  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  };

  const fieldStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  };

  const labelStyle = {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text-primary)',
  };

  const inputStyle = {
    padding: '14px 16px',
    fontSize: '1rem',
    border: '1px solid var(--divider)',
    borderRadius: '10px',
    backgroundColor: 'var(--bg-paper)',
    color: 'var(--text-primary)',
    fontFamily: 'var(--sans)',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
    fontFamily: 'var(--sans)',
  };

  const rowStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  };

  const submitButtonStyle = {
    padding: '0.6em 1.2em',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginTop: '8px',
    width: '100%',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.12)',
  };

  const successStyle = {
    padding: '24px',
    backgroundColor: '#D1F4E8',
    border: '1px solid #6EE7B7',
    borderRadius: '10px',
    color: '#065F46',
    textAlign: 'center',
  };

  if (submitted) {
    return (
      <div style={containerStyle}>
        <div style={successStyle}>
          <h3 style={{ margin: '0 0 8px 0', fontFamily: 'Georgia, serif' }}>✅ Request Created!</h3>
          <p style={{ margin: 0, fontSize: '0.875rem' }}>Redirecting to your requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h2 style={{ fontFamily: 'Georgia, serif', marginBottom: '8px' }}>Create Service Request</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.875rem' }}>
        Describe your service need and we'll match you with professionals
      </p>

      <form onSubmit={handleSubmit} style={formStyle}>
        {/* Error Alert */}
        {errors.submit && <FormFeedback type="error" message={errors.submit} />}

        {/* Category */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Service Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            style={{
              ...inputStyle,
              borderColor: touched.category && errors.category ? '#EF4444' : 'var(--divider)',
              boxShadow: touched.category && errors.category ? '0 0 0 3px rgba(239, 68, 68, 0.1)' : 'none',
            }}
          >
            <option value="">Select a category...</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {touched.category && errors.category && <FormFeedback type="error" message={errors.category} />}
        </div>

        {/* Description */}
        <div style={fieldStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={labelStyle}>Description * ({formData.description.length}/10 min)</label>
            {formData.description.length >= 10 && <span style={{ fontSize: '0.75rem', color: '#059669' }}>✓</span>}
          </div>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Describe what you need help with... (at least 10 characters)"
            required
            style={{
              ...textareaStyle,
              borderColor: touched.description && errors.description ? '#EF4444' : formData.description.length >= 10 ? '#10B981' : 'var(--divider)',
              boxShadow: touched.description && errors.description ? '0 0 0 3px rgba(239, 68, 68, 0.1)' : formData.description.length >= 10 ? '0 0 0 3px rgba(16, 185, 129, 0.1)' : 'none',
            }}
          />
          {touched.description && errors.description && <FormFeedback type="error" message={errors.description} />}
        </div>

        {/* Location */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Address *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Street address"
            required
            style={{
              ...inputStyle,
              borderColor: touched.location && errors.location ? '#EF4444' : 'var(--divider)',
              boxShadow: touched.location && errors.location ? '0 0 0 3px rgba(239, 68, 68, 0.1)' : 'none',
            }}
          />
          {touched.location && errors.location && <FormFeedback type="error" message={errors.location} />}
        </div>

        {/* City */}
        <div style={fieldStyle}>
          <label style={labelStyle}>City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City name"
            required
            style={inputStyle}
          />
        </div>

        {/* Preferred Date & Time */}
        <div style={rowStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Preferred Date *</label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Preferred Time *</label>
            <input
              type="time"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
        </div>

        {/* Urgency */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Urgency Level</label>
          <select
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="low">Low - Can wait a few days</option>
            <option value="medium">Medium - Within a week</option>
            <option value="high">High - As soon as possible</option>
          </select>
        </div>

        {/* Budget */}
        <div style={rowStyle}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Budget Min (₪)</label>
            <input
              type="number"
              name="budgetMin"
              value={formData.budgetMin}
              onChange={handleChange}
              placeholder="Minimum budget"
              min="0"
              style={inputStyle}
            />
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Budget Max (₪)</label>
            <input
              type="number"
              name="budgetMax"
              value={formData.budgetMax}
              onChange={handleChange}
              placeholder="Maximum budget"
              min="0"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          style={{
            ...submitButtonStyle,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
          onMouseEnter={e => !loading && (e.currentTarget.style.backgroundColor = 'var(--primary-light)') && (e.currentTarget.style.boxShadow = '0 4px 16px rgba(58, 90, 64, 0.16)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--primary-main)') && (e.currentTarget.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.12)')}
        >
          {loading && <LoadingSpinner size={18} color="white" />}
          {loading ? 'Creating Request...' : 'Create Request'}
        </button>
      </form>

      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '16px' }}>
        * Required fields
      </p>
    </div>
  );
}
