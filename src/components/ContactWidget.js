'use client';

import { useState } from 'react';

const WHATSAPP_NUMBER = '918107030001';

export default function ContactWidget() {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Sending message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      const data = await response.json();
      if (response.ok) {
        setStatus(data.message || 'Message sent! Redirecting to WhatsApp...');
        
        // Open WhatsApp with pre-filled details
        const whatsappText = encodeURIComponent(
          `Hi Dianchi Atelier Concierge,\nMy name is ${name} (${email}).\nInquiry: ${message}`
        );
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`, '_blank');

        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus(data.error || 'Failed to submit request.');
      }
    } catch (err) {
      setStatus('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-widget-wrapper">
      <button
        className="contact-widget-btn"
        onClick={(e) => { e.stopPropagation(); setPopoverOpen(!popoverOpen); }}
        aria-label="Contact Dianchi Support"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        <span className="widget-label">Contact Us</span>
      </button>

      <div className={`contact-popover${popoverOpen ? ' active' : ''}`} style={{ width: '350px' }}>
        <div className="popover-header">
          <h4>Atelier Dianchi Concierge</h4>
          <button className="popover-close-btn" onClick={() => setPopoverOpen(false)} aria-label="Close Contact Panel">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="popover-body" style={{ maxHeight: '420px', overflowY: 'auto' }}>
          <p style={{ marginBottom: '16px' }}>Send us a message, and our custom fittings atelier will assist you shortly.</p>
          
          {status && (
            <div style={{
              fontSize: '0.8rem',
              color: status.includes('Message sent') || status.includes('successfully') ? '#2b542c' : '#c5a059',
              backgroundColor: status.includes('Message sent') || status.includes('successfully') ? '#e2f0d9' : '#fcf8e3',
              padding: '10px',
              marginBottom: '16px',
              textAlign: 'center',
              borderRadius: '2px'
            }}>
              {status}
            </div>
          )}

          <form onSubmit={handleContactSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <input
                type="text"
                placeholder="YOUR NAME"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.75rem',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-primary)',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.75rem',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-primary)',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)'
                }}
              />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <textarea
                placeholder="HOW CAN WE ASSIST YOU?"
                required
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '0.75rem',
                  border: '1px solid var(--border-color)',
                  backgroundColor: 'var(--bg-primary)',
                  outline: 'none',
                  fontFamily: 'var(--font-sans)',
                  resize: 'none'
                }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                fontSize: '0.7rem',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.25s'
              }}
            >
              {loading ? 'Submitting...' : 'Send Message & Chat via WhatsApp'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
