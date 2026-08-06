import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, Check, X } from 'lucide-react';
import SEOManager from '../components/SEOManager';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'wedding',
    eventDate: '',
    guests: '150',
    message: '',
    honeypot: '' // spam protection
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check honeypot bot trap
    if (formData.honeypot !== '') {
      console.log('Bot detected');
      return; // Silently ignore bot submission
    }

    setIsSubmitted(true);
  };

  const getWhatsAppURL = () => {
    const text = `Hi Subham Party Hall! I've sent a booking enquiry from your website:
- Name: ${formData.name}
- Phone: ${formData.phone}
- Event Type: ${formData.eventType}
- Event Date: ${formData.eventDate || 'TBD'}
- Guests: ${formData.guests}
- Message: ${formData.message || 'No additional notes.'}`;
    return `https://wa.me/917010162288?text=${encodeURIComponent(text)}`;
  };

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="Contact & Bookings" 
        description="Contact Subham Party Hall A/C, Arumbakkam, Chennai. Send an enquiry with your event date and guest count, or call/WhatsApp directly."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">Book Your Date</span>
          <h2>Connect With Our Coordinator</h2>
          <p>Fill out the form below, call us directly, or chat on WhatsApp to check slot availability and schedule a free hall inspection.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          textAlign: 'left'
        }}>
          {/* Contact Details & Info */}
          <div>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '24px', color: 'var(--primary-maroon-dark)' }}>
              Get In Touch Instantly
            </h3>
            <p style={{ marginBottom: '32px', fontSize: '1.025rem', lineHeight: 1.6 }}>
              For rapid quotes, price reductions, and custom flower decor discussions, dealing directly with our owner via call or WhatsApp gets the fastest response.
            </p>

            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              marginBottom: '40px'
            }}>
              <li style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(142,36,56,0.1)',
                  color: 'var(--primary-maroon)',
                  flexShrink: 0
                }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-charcoal)', marginBottom: '4px' }}>Address:</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                    No.834/596, 1st Floor, Poonamallee High Road, Srinivasar Koil St, Opp. Panchaliyamman, Amaravathi Nagar, Arumbakkam, Chennai, Tamil Nadu 600106
                  </p>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold-dark)', fontWeight: 600, display: 'block', marginTop: '4px' }}>
                    Landmark: Directly opposite Panchaliyamman Temple
                  </span>
                </div>
              </li>

              <li style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(142,36,56,0.1)',
                  color: 'var(--primary-maroon)',
                  flexShrink: 0
                }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-charcoal)', marginBottom: '4px' }}>Phone Support:</h4>
                  <a href="tel:+917010162288" style={{ fontSize: '1.1rem', color: 'var(--primary-maroon)', fontWeight: 700 }}>
                    +91 70101 62288
                  </a>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>Call us anytime between 7:00 AM and 10:00 PM</p>
                </div>
              </li>

              <li style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(142,36,56,0.1)',
                  color: 'var(--primary-maroon)',
                  flexShrink: 0
                }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-charcoal)', marginBottom: '4px' }}>Email Support:</h4>
                  <a href="mailto:subhampartyhallchennai@gmail.com" style={{ fontSize: '1rem', color: 'var(--primary-maroon-light)' }}>
                    enquiry@subhampartyhall.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Booking Form Card */}
          <div className="premium-card" style={{ padding: '36px', backgroundColor: '#FFFFFF' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: 'var(--primary-maroon)' }}>
              Send Booking Enquiry
            </h3>

            <form onSubmit={handleSubmit}>
              {/* Honeypot Spam Protection Field - hidden from users */}
              <div style={{ display: 'none' }}>
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  placeholder="Leave this empty if human"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter full name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Mobile number"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="eventType">Event Type</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="wedding">Wedding / Reception</option>
                    <option value="birthday">Birthday Party</option>
                    <option value="engagement">Engagement Ceremony</option>
                    <option value="corporate">Corporate Function</option>
                    <option value="other">Other Celebration</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="eventDate">Event Date</label>
                  <input
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="guests">Approx. Guest Count</label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  required
                  value={formData.guests}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. 150"
                  min="10"
                  max="600"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message / Special Demands</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Mention catering, decorations, timings, or specific queries..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '12px' }}
              >
                <Send size={18} />
                <span>Submit Details</span>
              </button>
            </form>
          </div>
        </div>

        {/* Embedded Interactive Map */}
        <div style={{
          marginTop: '64px',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-medium)',
          border: '2px solid var(--border-gold)',
          height: '450px'
        }}>
          <iframe
            title="Subham Party Hall Interactive Google Maps Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.4258957867375!2d80.2074177759815!3d13.077421112658826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d7bb1e84f7%3A0x5f301f22ccac6b7f!2sSubham%20Party%20Hall!5e0!3m2!1sen!2sin!4v1786044700000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Success Modal */}
      {isSubmitted && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(30, 20, 22, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '24px'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-md)',
            padding: '40px 32px',
            maxWidth: '500px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            border: '2px solid var(--border-gold)',
            position: 'relative'
          }}>
            <button
              onClick={() => setIsSubmitted(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                color: 'var(--text-light)',
                cursor: 'pointer'
              }}
            >
              <X size={20} />
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'rgba(142,36,56,0.1)',
              color: 'var(--primary-maroon)',
              margin: '0 auto 24px auto'
            }}>
              <Check size={36} />
            </div>

            <h3 style={{ fontSize: '1.75rem', marginBottom: '12px', color: 'var(--primary-maroon-dark)' }}>
              Enquiry Submitted!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '32px' }}>
              Your booking details have been locally processed. To secure slot confirmation immediately, click the button below to send your details directly to the hall owner via WhatsApp.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a
                href={getWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
              >
                <MessageSquare size={18} />
                <span>Confirm Instantly via WhatsApp</span>
              </a>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn btn-secondary"
                style={{ width: '100%' }}
              >
                Back to Site
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
