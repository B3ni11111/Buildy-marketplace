import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiClient } from '../api/client';
import { useUser } from '../context/UserContext';
import { Icon } from '../components/Icon';

export function MessagesPage() {
  const { currentUser, currentUserRole } = useUser();
  const [searchParams] = useSearchParams();
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalData, setProposalData] = useState({
    proposedPrice: '',
    timeline: '',
    description: '',
    notes: '',
  });
  const [submittingProposal, setSubmittingProposal] = useState(false);

  const requestId = searchParams.get('request');
  const customerId = searchParams.get('customer');

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const data = await apiClient.get('/messages');
        setCards(data || []);

        if (requestId && customerId && currentUserRole === 'professional') {
          const card = data?.find(m => m.requestId === requestId && m.customerId === customerId);
          if (card) {
            setSelectedCard(card);
          }
        } else if (currentUserRole === 'customer') {
          if (data && data.length > 0) {
            setSelectedCard(data[0]);
          }
        }
      } catch (error) {
        console.error('Error loading cards:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCards();
  }, [requestId, customerId, currentUserRole]);

  const getWhatsAppLink = (phoneNumber) => {
    return `https://wa.me/${phoneNumber}?text=Hi%20from%20Buildy!`;
  };

  const handleProposalChange = (e) => {
    const { name, value } = e.target;
    setProposalData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSendProposal = async (e) => {
    e.preventDefault();
    setSubmittingProposal(true);

    try {
      const proposalMessage = {
        id: `m-${Date.now()}`,
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderType: currentUserRole,
        text: `**PROPOSAL**\n\nProposed Price: ₪${proposalData.proposedPrice}\nTimeline: ${proposalData.timeline}\n\n${proposalData.description}\n\nAdditional Notes:\n${proposalData.notes}`,
        timestamp: new Date(),
        isProposal: true,
      };

      // Update via API to persist
      const updatedCard = await apiClient.updateCard(selectedCard.id, proposalMessage);
      setSelectedCard(updatedCard);

      const updatedCards = cards.map(c =>
        c.id === selectedCard.id ? updatedCard : c
      );
      setCards(updatedCards);

      setProposalData({
        proposedPrice: '',
        timeline: '',
        description: '',
        notes: '',
      });
      setShowProposalForm(false);
    } catch (error) {
      console.error('Error sending proposal:', error);
      alert('Failed to send proposal. Please try again.');
    } finally {
      setSubmittingProposal(false);
    }
  };

  const containerStyle = {
    display: 'flex',
    height: 'calc(100vh - 70px)',
    backgroundColor: 'var(--bg-default)',
  };

  const sidebarStyle = {
    width: '300px',
    borderRight: '1px solid var(--divider)',
    backgroundColor: 'var(--bg-paper)',
    overflow: 'auto',
    display: 'flex',
    flexDirection: 'column',
  };

  const cardItemStyle = (isSelected) => ({
    padding: '12px 16px',
    borderBottom: '1px solid var(--divider)',
    cursor: 'pointer',
    backgroundColor: isSelected ? 'var(--bg-default)' : 'transparent',
    transition: 'background-color 0.2s ease',
    borderLeft: isSelected ? '4px solid var(--primary-main)' : '4px solid transparent',
  });

  const chatAreaStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: 'var(--bg-paper)',
    padding: '24px',
    overflow: 'auto',
  };

  const cardDisplayStyle = {
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '14px',
    border: '1px solid var(--divider)',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(58, 90, 64, 0.08)',
    maxWidth: '450px',
    transition: 'all 0.2s ease',
  };

  const cardImageStyle = {
    width: '100%',
    height: '240px',
    backgroundColor: 'var(--bg-default)',
    objectFit: 'cover',
  };

  const cardContentStyle = {
    padding: '20px',
  };

  const cardTitleStyle = {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    fontFamily: 'Georgia, serif',
    margin: '0 0 4px 0',
  };

  const cardSubtitleStyle = {
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
    margin: '0 0 12px 0',
  };

  const cardDescriptionStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-light)',
    lineHeight: '1.5',
    margin: '0 0 16px 0',
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  };

  const cardFooterStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid var(--divider)',
  };

  const badgeStyle = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: '6px',
    backgroundColor: '#E8F5E9',
    color: '#388E3C',
    fontSize: '0.7rem',
    fontWeight: '600',
  };

  const viewButtonStyle = {
    padding: '8px 16px',
    backgroundColor: 'var(--primary-main)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.8rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px',
  };

  const modalStyle = {
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '14px',
    width: '100%',
    maxWidth: '600px',
    maxHeight: '90vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    overflow: 'hidden',
  };

  const modalImageStyle = {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
  };

  const modalContentStyle = {
    flex: 1,
    overflow: 'auto',
    padding: '24px',
  };

  const modalTitleStyle = {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    fontFamily: 'Georgia, serif',
    margin: '0 0 4px 0',
  };

  const modalSubtitleStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    margin: '0 0 20px 0',
  };

  const modalSectionStyle = {
    marginBottom: '20px',
  };

  const sectionTitleStyle = {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    margin: '0 0 8px 0',
    textTransform: 'uppercase',
  };

  const sectionContentStyle = {
    fontSize: '0.875rem',
    color: 'var(--text-light)',
    lineHeight: '1.6',
  };

  const modalFooterStyle = {
    padding: '20px 24px',
    borderTop: '1px solid var(--divider)',
    display: 'flex',
    gap: '12px',
    justifyContent: 'flex-end',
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

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid var(--divider)',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    fontFamily: 'var(--sans)',
    boxSizing: 'border-box',
  };

  const proposalButtonStyle = {
    padding: '8px 16px',
    backgroundColor: '#FF9800',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
  };

  const proposalFormStyle = {
    backgroundColor: 'var(--bg-paper)',
    borderRadius: '14px',
    width: '90%',
    maxWidth: '600px',
    padding: '24px',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  };

  const closeButtonStyle = {
    padding: '8px 16px',
    backgroundColor: 'var(--bg-default)',
    color: 'var(--text-primary)',
    border: '1px solid var(--divider)',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  };

  const whatsappButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    backgroundColor: '#25D366',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
  };

  const emptyStateStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    color: 'var(--text-secondary)',
  };

  if (loading) {
    return (
      <div style={{ ...containerStyle, justifyContent: 'center', alignItems: 'center' }}>
        <p>Loading cards...</p>
      </div>
    );
  }

  const filteredCards = currentUserRole === 'customer'
    ? cards.filter(m => m.customerId === currentUser.id)
    : cards.filter(m => m.professionalId === currentUser.id);

  return (
    <div style={containerStyle}>
      {/* Sidebar - Card List */}
      <div style={sidebarStyle}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--divider)' }}>
          <h3 style={{ margin: '0 0 8px 0', fontSize: '0.875rem', fontWeight: '600' }}>Cards</h3>
          <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            {filteredCards.length} card{filteredCards.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredCards.map(card => (
          <div
            key={card.id}
            style={cardItemStyle(selectedCard?.id === card.id)}
            onClick={() => setSelectedCard(card)}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--bg-default)'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = selectedCard?.id === card.id ? 'var(--bg-default)' : 'transparent'}
          >
            <div style={{ fontWeight: '500', fontSize: '0.85rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
              {currentUserRole === 'customer' ? card.professionalName : card.customerName}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {card.requestTitle}
            </div>
          </div>
        ))}

        {filteredCards.length === 0 && (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            No cards yet
          </div>
        )}
      </div>

      {/* Main Area - Card Display */}
      <div style={chatAreaStyle}>
        {selectedCard ? (
          <div
            style={cardDisplayStyle}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(58, 90, 64, 0.12)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(58, 90, 64, 0.08)';
            }}
          >
            <img
              src={currentUserRole === 'customer' ? 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=240&fit=crop' : 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=240&fit=crop'}
              alt="Card"
              style={cardImageStyle}
            />

            <div style={cardContentStyle}>
              <h3 style={cardTitleStyle}>
                {currentUserRole === 'customer' ? selectedCard.professionalName : selectedCard.customerName}
              </h3>
              <p style={cardSubtitleStyle}>
                {selectedCard.requestTitle}
              </p>

              <p style={cardDescriptionStyle}>
                {selectedCard.messages[0]?.text}
              </p>

              <div style={cardFooterStyle}>
                <span style={badgeStyle}>Open</span>
                <button
                  onClick={() => setShowModal(true)}
                  style={viewButtonStyle}
                  onMouseEnter={e => {
                    e.target.style.backgroundColor = 'var(--primary-light)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.backgroundColor = 'var(--primary-main)';
                  }}
                >
                  View Card
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div style={emptyStateStyle}>
            <Icon name="briefcase" size={48} color="var(--text-secondary)" />
            <p style={{ marginTop: '12px' }}>Select a card to view details</p>
          </div>
        )}
      </div>

      {/* Full Card Modal */}
      {showModal && selectedCard && (
        <div style={modalOverlayStyle} onClick={() => setShowModal(false)}>
          <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
            <img
              src={currentUserRole === 'customer' ? 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop' : 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=300&fit=crop'}
              alt="Full Card"
              style={modalImageStyle}
            />

            <div style={modalContentStyle}>
              <h2 style={modalTitleStyle}>
                {currentUserRole === 'customer' ? selectedCard.professionalName : selectedCard.customerName}
              </h2>
              <p style={modalSubtitleStyle}>
                {selectedCard.requestTitle}
              </p>

              <div style={modalSectionStyle}>
                <h4 style={sectionTitleStyle}>Request Details</h4>
                <div style={sectionContentStyle}>
                  {selectedCard.messages[0]?.text}
                </div>
              </div>

              <div style={modalSectionStyle}>
                <h4 style={sectionTitleStyle}>Conversation ({selectedCard.messages.length} messages)</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedCard.messages.map((msg, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px',
                        backgroundColor: 'var(--bg-default)',
                        borderRadius: '8px',
                        fontSize: '0.8rem',
                        color: 'var(--text-light)',
                        borderLeft: msg.senderType === currentUserRole ? '3px solid var(--primary-main)' : '3px solid var(--divider)',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                        {msg.senderName} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div>{msg.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={modalFooterStyle}>
              <button
                onClick={() => setShowModal(false)}
                style={closeButtonStyle}
                onMouseEnter={e => {
                  e.target.style.backgroundColor = 'var(--divider)';
                }}
                onMouseLeave={e => {
                  e.target.style.backgroundColor = 'var(--bg-default)';
                }}
              >
                Close
              </button>
              {currentUserRole === 'professional' && (
                <button
                  onClick={() => setShowProposalForm(true)}
                  style={proposalButtonStyle}
                  onMouseEnter={e => e.target.style.backgroundColor = '#F57C00'}
                  onMouseLeave={e => e.target.style.backgroundColor = '#FF9800'}
                >
                  Send Proposal
                </button>
              )}
              <a
                href={getWhatsAppLink(currentUserRole === 'customer' ? '972501234567' : '972509876543')}
                target="_blank"
                rel="noopener noreferrer"
                style={whatsappButtonStyle}
                onMouseEnter={e => e.target.style.backgroundColor = '#1FAE59'}
                onMouseLeave={e => e.target.style.backgroundColor = '#25D366'}
              >
                <Icon name="messageSquare" size={16} color="white" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Proposal Form Modal */}
      {showProposalForm && selectedCard && currentUserRole === 'professional' && (
        <div style={modalOverlayStyle} onClick={() => setShowProposalForm(false)}>
          <div style={proposalFormStyle} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ margin: '0 0 8px 0', fontFamily: 'Georgia, serif', fontSize: '1.5rem' }}>
              Send Proposal
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '0.875rem' }}>
              Submit your proposal for this request from {selectedCard.customerName}
            </p>

            <form onSubmit={handleSendProposal}>
              {/* Proposed Price */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Proposed Price (₪) *</label>
                <input
                  type="number"
                  name="proposedPrice"
                  value={proposalData.proposedPrice}
                  onChange={handleProposalChange}
                  placeholder="e.g., 1500"
                  style={inputStyle}
                  required
                />
              </div>

              {/* Timeline */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Timeline *</label>
                <input
                  type="text"
                  name="timeline"
                  value={proposalData.timeline}
                  onChange={handleProposalChange}
                  placeholder="e.g., 3-5 days, 1 week, 2 weeks"
                  style={inputStyle}
                  required
                />
              </div>

              {/* Description */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Work Description *</label>
                <textarea
                  name="description"
                  value={proposalData.description}
                  onChange={handleProposalChange}
                  placeholder="Describe the work you'll do, materials you'll use, approach, etc."
                  style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
                  required
                />
              </div>

              {/* Notes */}
              <div style={formGroupStyle}>
                <label style={labelStyle}>Additional Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={proposalData.notes}
                  onChange={handleProposalChange}
                  placeholder="Any additional terms, conditions, or information for the customer"
                  style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button
                  type="button"
                  onClick={() => setShowProposalForm(false)}
                  style={closeButtonStyle}
                  onMouseEnter={e => {
                    e.target.style.backgroundColor = 'var(--divider)';
                  }}
                  onMouseLeave={e => {
                    e.target.style.backgroundColor = 'var(--bg-default)';
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingProposal || !proposalData.proposedPrice || !proposalData.timeline || !proposalData.description}
                  style={{
                    ...proposalButtonStyle,
                    opacity: submittingProposal || !proposalData.proposedPrice || !proposalData.timeline || !proposalData.description ? 0.6 : 1,
                    cursor: submittingProposal || !proposalData.proposedPrice || !proposalData.timeline || !proposalData.description ? 'not-allowed' : 'pointer',
                  }}
                  onMouseEnter={e => {
                    if (!e.target.disabled) {
                      e.target.style.backgroundColor = '#F57C00';
                    }
                  }}
                  onMouseLeave={e => {
                    e.target.style.backgroundColor = '#FF9800';
                  }}
                >
                  {submittingProposal ? 'Sending...' : 'Send Proposal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
