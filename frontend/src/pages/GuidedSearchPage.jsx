import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';
import { Icon } from '../components/Icon';

export function GuidedSearchPage() {
  const navigate = useNavigate();
  const { currentUserRole } = useUser();
  const [professionals, setProfessionals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [wizardComplete, setWizardComplete] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);

  const [searchParams, setSearchParams] = useState({
    category: '',
    location: '',
    urgency: 'Medium',
    preferredTime: 'Anytime',
    budgetMin: '',
    budgetMax: '',
    specificIssue: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profsData, catsData] = await Promise.all([
          apiClient.get('/professionals'),
          apiClient.get('/categories'),
        ]);
        setProfessionals(profsData);
        setCategories(catsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    // Hide scroll hint after 5 seconds or on first scroll
    const timer = setTimeout(() => setShowScrollHint(false), 5000);
    const handleScroll = () => {
      if (showScrollHint) setShowScrollHint(false);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showScrollHint]);

  const getSpecificQuestions = () => {
    switch (searchParams.category) {
      case 'plumbing':
        return [
          { id: 'leak', label: 'Leak?' },
          { id: 'toilet', label: 'Toilet?' },
          { id: 'kitchen', label: 'Kitchen?' },
          { id: 'water-pressure', label: 'Water Pressure?' },
        ];
      case 'electrical':
        return [
          { id: 'outage', label: 'Power Outage?' },
          { id: 'outlet', label: 'Outlet?' },
          { id: 'lighting', label: 'Lighting?' },
        ];
      case 'hvac':
        return [
          { id: 'heating', label: 'Heating?' },
          { id: 'cooling', label: 'Cooling?' },
          { id: 'maintenance', label: 'Maintenance?' },
        ];
      default:
        return [];
    }
  };

  const steps = [
    {
      id: 'category',
      title: 'What service do you need?',
      description: 'Choose the type of service you\'re looking for',
      type: 'category',
    },
    {
      id: 'location',
      title: 'Where do you need the service?',
      description: 'Tell us your location',
      type: 'location',
    },
    {
      id: 'urgency',
      title: 'How urgent is this?',
      description: 'What\'s your timeline?',
      type: 'urgency',
    },
    {
      id: 'budget',
      title: 'What\'s your budget?',
      description: 'Helps us find the right fit',
      type: 'budget',
    },
    {
      id: 'time',
      title: 'When do you prefer to schedule?',
      description: 'Choose your preferred time',
      type: 'time',
    },
    ...(searchParams.category ? [{
      id: 'specific',
      title: `Tell us more about the ${searchParams.category} issue`,
      description: 'What\'s the main problem?',
      type: 'specific',
    }] : []),
  ];

  const handleNext = () => {
    if (currentStep === 0 && !searchParams.category) {
      alert('Please select a category');
      return;
    }

    if (currentStep === steps.length - 1) {
      // Complete wizard
      setWizardComplete(true);
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setFadeOut(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setFadeOut(false);
      }, 300);
    }
  };

  const handlePrevious = () => {
    if (currentStep === 0) return;
    setFadeOut(true);
    setTimeout(() => {
      setCurrentStep(prev => Math.max(0, prev - 1));
      setFadeOut(false);
    }, 300);
  };

  const filteredProfessionals = professionals.filter(prof => {
    if (searchParams.category && !prof.categories.includes(searchParams.category)) {
      return false;
    }
    if (searchParams.location && !prof.serviceAreas.some(area =>
      area.toLowerCase().includes(searchParams.location.toLowerCase())
    )) {
      return false;
    }
    return true;
  });

  // Styles
  const pageStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-default)',
  };

  const wizardSectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '20px',
    backgroundColor: 'var(--bg-default)',
  };

  const wizardStyle = {
    width: '100%',
    maxWidth: '600px',
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '20px',
    padding: '48px 40px',
    boxShadow: '0 10px 40px rgba(58, 90, 64, 0.1)',
  };

  const progressBarStyle = {
    display: 'flex',
    gap: '8px',
    marginBottom: '32px',
    justifyContent: 'center',
  };

  const progressDotStyle = (index) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: index <= currentStep ? 'var(--primary-main)' : 'var(--divider)',
    transition: 'all 0.3s ease',
  });

  const stepTitleStyle = {
    fontSize: '1.75rem',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 12px 0',
    transition: 'opacity 0.3s ease',
    opacity: fadeOut ? 0 : 1,
  };

  const stepDescriptionStyle = {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    margin: '0 0 32px 0',
    transition: 'opacity 0.3s ease',
    opacity: fadeOut ? 0 : 1,
  };

  const stepContentStyle = {
    minHeight: '200px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    transition: 'opacity 0.3s ease',
    opacity: fadeOut ? 0 : 1,
  };

  const optionGridStyle = {
    display: 'grid',
    gap: '12px',
  };

  const optionButtonStyle = (isSelected) => ({
    padding: '16px 20px',
    borderRadius: '12px',
    border: `2px solid ${isSelected ? 'var(--primary-main)' : 'var(--divider)'}`,
    backgroundColor: isSelected ? 'var(--bg-default)' : 'var(--bg-paper)',
    color: isSelected ? 'var(--primary-main)' : 'var(--text-primary)',
    fontSize: '1rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'left',
  });

  const inputStyle = {
    padding: '16px 20px',
    borderRadius: '12px',
    border: '2px solid var(--divider)',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    fontFamily: 'var(--sans)',
  };

  const budgetContainerStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '12px',
    marginTop: '32px',
  };

  const buttonStyle = (isPrimary) => ({
    flex: 1,
    padding: '14px 24px',
    borderRadius: '12px',
    border: isPrimary ? 'none' : '2px solid var(--divider)',
    backgroundColor: isPrimary ? 'var(--primary-main)' : 'var(--bg-default)',
    color: isPrimary ? 'white' : 'var(--text-primary)',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  });

  // Results section styles
  const resultsSectionStyle = {
    padding: '60px 32px',
    backgroundColor: 'var(--bg-default)',
  };

  const resultsContainerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const resultsTitleStyle = {
    fontSize: '2rem',
    fontFamily: 'Georgia, serif',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 12px 0',
  };

  const resultsCountStyle = {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    margin: '0 0 32px 0',
  };

  const professionalsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
  };

  const profCardStyle = {
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '14px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(58, 90, 64, 0.06)',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
  };

  const profCardImageStyle = {
    width: '100%',
    height: '200px',
    backgroundColor: 'var(--bg-default)',
    objectFit: 'cover',
  };

  const profCardContentStyle = {
    padding: '16px',
  };

  const profCardNameStyle = {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 4px 0',
  };

  const profCardRatingStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    margin: '0 0 8px 0',
  };

  const profCardDescriptionStyle = {
    fontSize: '0.8rem',
    color: 'var(--text-light)',
    margin: '0 0 12px 0',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  };

  const profCardFooterStyle = {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  };

  const tagStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-secondary)',
    borderRadius: '6px',
    fontSize: '0.7rem',
    fontWeight: '600',
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '48px 24px',
    color: 'var(--text-secondary)',
  };

  const handleOptionClick = (value, field) => {
    setSearchParams(prev => ({
      ...prev,
      [field]: prev[field] === value ? '' : value,
    }));
  };

  const handleSpecificIssueToggle = (issueId) => {
    const issues = searchParams.specificIssue.split(',').filter(Boolean);
    const newIssues = issues.includes(issueId)
      ? issues.filter(i => i !== issueId)
      : [...issues, issueId];
    setSearchParams(prev => ({
      ...prev,
      specificIssue: newIssues.join(','),
    }));
  };

  const renderStepContent = () => {
    const step = steps[currentStep];

    switch (step.type) {
      case 'category':
        return (
          <div style={optionGridStyle}>
            {categories.map(cat => (
              <button
                key={cat.id}
                style={optionButtonStyle(searchParams.category === cat.id)}
                onClick={() => setSearchParams(prev => ({ ...prev, category: prev.category === cat.id ? '' : cat.id }))}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--bg-default)';
                  e.target.style.borderColor = 'var(--primary-main)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = searchParams.category === cat.id ? 'var(--bg-default)' : 'var(--bg-paper)';
                  e.target.style.borderColor = searchParams.category === cat.id ? 'var(--primary-main)' : 'var(--divider)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Icon name={cat.icon} size={24} color={searchParams.category === cat.id ? 'var(--primary-main)' : 'var(--text-secondary)'} />
                  <span>{cat.name}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case 'location':
        return (
          <input
            type="text"
            value={searchParams.location}
            onChange={(e) => setSearchParams(prev => ({ ...prev, location: e.target.value }))}
            placeholder="e.g., Tel Aviv, Ramat Gan, Petach Tikva"
            style={inputStyle}
            autoFocus
          />
        );

      case 'urgency':
        return (
          <div style={optionGridStyle}>
            {['Low', 'Medium', 'High', 'Urgent'].map(level => (
              <button
                key={level}
                style={optionButtonStyle(searchParams.urgency === level)}
                onClick={() => setSearchParams(prev => ({ ...prev, urgency: level }))}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--bg-default)';
                  e.target.style.borderColor = 'var(--primary-main)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = searchParams.urgency === level ? 'var(--bg-default)' : 'var(--bg-paper)';
                  e.target.style.borderColor = searchParams.urgency === level ? 'var(--primary-main)' : 'var(--divider)';
                }}
              >
                {level} Priority
              </button>
            ))}
          </div>
        );

      case 'budget':
        return (
          <div style={budgetContainerStyle}>
            <input
              type="number"
              value={searchParams.budgetMin}
              onChange={(e) => setSearchParams(prev => ({ ...prev, budgetMin: e.target.value }))}
              placeholder="Min (₪)"
              style={inputStyle}
              autoFocus
            />
            <input
              type="number"
              value={searchParams.budgetMax}
              onChange={(e) => setSearchParams(prev => ({ ...prev, budgetMax: e.target.value }))}
              placeholder="Max (₪)"
              style={inputStyle}
            />
          </div>
        );

      case 'time':
        return (
          <div style={optionGridStyle}>
            {['Morning', 'Afternoon', 'Evening', 'Anytime'].map(time => (
              <button
                key={time}
                style={optionButtonStyle(searchParams.preferredTime === time)}
                onClick={() => setSearchParams(prev => ({ ...prev, preferredTime: time }))}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--bg-default)';
                  e.target.style.borderColor = 'var(--primary-main)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = searchParams.preferredTime === time ? 'var(--bg-default)' : 'var(--bg-paper)';
                  e.target.style.borderColor = searchParams.preferredTime === time ? 'var(--primary-main)' : 'var(--divider)';
                }}
              >
                {time}
              </button>
            ))}
          </div>
        );

      case 'specific':
        return (
          <div style={optionGridStyle}>
            {getSpecificQuestions().map(q => (
              <button
                key={q.id}
                style={optionButtonStyle(searchParams.specificIssue.includes(q.id))}
                onClick={() => handleSpecificIssueToggle(q.id)}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--bg-default)';
                  e.target.style.borderColor = 'var(--primary-main)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = searchParams.specificIssue.includes(q.id) ? 'var(--bg-default)' : 'var(--bg-paper)';
                  e.target.style.borderColor = searchParams.specificIssue.includes(q.id) ? 'var(--primary-main)' : 'var(--divider)';
                }}
              >
                {q.label}
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div style={{ ...pageStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.7; }
        }
      `}</style>

      {/* Wizard Section */}
      <div style={wizardSectionStyle}>
        <div style={wizardStyle}>
          {/* Progress Bar */}
          <div style={progressBarStyle}>
            {steps.map((_, idx) => (
              <div key={idx} style={progressDotStyle(idx)} />
            ))}
          </div>

          {/* Step Title & Description */}
          <h1 style={stepTitleStyle}>
            {steps[currentStep].title}
          </h1>
          <p style={stepDescriptionStyle}>
            {steps[currentStep].description}
          </p>

          {/* Step Content */}
          <div style={stepContentStyle}>
            {renderStepContent()}
          </div>

          {/* Navigation Buttons */}
          <div style={buttonContainerStyle}>
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              style={{
                ...buttonStyle(false),
                opacity: currentStep === 0 ? 0.5 : 1,
                cursor: currentStep === 0 ? 'not-allowed' : 'pointer',
              }}
              onMouseEnter={e => {
                if (currentStep > 0) {
                  e.target.style.backgroundColor = 'var(--divider)';
                  e.target.style.borderColor = 'var(--primary-main)';
                }
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'var(--bg-default)';
                e.target.style.borderColor = 'var(--divider)';
              }}
            >
              ← Previous
            </button>

            <button
              onClick={handleNext}
              style={buttonStyle(true)}
              onMouseEnter={e => {
                e.target.style.backgroundColor = 'var(--primary-light)';
              }}
              onMouseLeave={e => {
                e.target.style.backgroundColor = 'var(--primary-main)';
              }}
            >
              {currentStep === steps.length - 1 ? 'View Results ↓' : 'Next →'}
            </button>
          </div>

          {/* Scroll Indicator - Below buttons */}
          {wizardComplete && showScrollHint && (
            <div
              style={{
                textAlign: 'center',
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid var(--divider)',
              }}
            >
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                ↓ Scroll to see results
              </div>
              <Icon name="chevronDown" size={20} color="var(--primary-main)" style={{ animation: 'bounce 2s infinite' }} />
            </div>
          )}
        </div>

      </div>

      {/* Results Section - Shown when wizard is complete */}
      {wizardComplete && (
        <div id="results-section" style={resultsSectionStyle}>
          <div style={resultsContainerStyle}>
            <h2 style={resultsTitleStyle}>Recommended Professionals</h2>
            <p style={resultsCountStyle}>
              Found {filteredProfessionals.length} professional{filteredProfessionals.length !== 1 ? 's' : ''}
            </p>

            {filteredProfessionals.length === 0 ? (
              <div style={emptyStateStyle}>
                <Icon name="briefcase" size={48} color="var(--text-secondary)" style={{ marginBottom: '16px' }} />
                <p>No professionals found matching your criteria</p>
                <p style={{ fontSize: '0.875rem' }}>Try adjusting your filters</p>
              </div>
            ) : (
              <div style={professionalsGridStyle}>
                {filteredProfessionals.map(prof => (
                  <div
                    key={prof.id}
                    style={profCardStyle}
                    onClick={() => navigate(`/professional/${prof.id}`)}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(58, 90, 64, 0.12)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(58, 90, 64, 0.06)';
                    }}
                  >
                    <img
                      src={prof.profileImage}
                      alt={prof.businessName}
                      style={profCardImageStyle}
                    />
                    <div style={profCardContentStyle}>
                      <h3 style={profCardNameStyle}>{prof.businessName}</h3>
                      <p style={profCardRatingStyle}>
                        ⭐ {prof.rating.toFixed(1)} • {prof.completedJobs} jobs
                      </p>
                      <p style={profCardDescriptionStyle}>
                        {prof.description}
                      </p>
                      <div style={profCardFooterStyle}>
                        {prof.serviceAreas.slice(0, 2).map((area, idx) => (
                          <span key={idx} style={tagStyle}>{area}</span>
                        ))}
                        {prof.verified && (
                          <span style={{ ...tagStyle, backgroundColor: '#E8F5E9', color: '#388E3C' }}>
                            ✓ Verified
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
