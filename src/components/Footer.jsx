import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

const Footer = ({ setActivePage }) => {
  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      backgroundColor: '#1E1416', // Very dark wine tint for contrast
      color: '#E0D8D9',
      paddingTop: '64px',
      paddingBottom: '24px',
      borderTop: '3px solid var(--accent-gold)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}>
          {/* Brand Info */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-serif)',
              color: 'var(--accent-gold-light)',
              fontSize: '1.5rem',
              marginBottom: '16px'
            }}>
              Subham Party Hall A/C
            </h3>
            <p style={{
              color: '#A89E9F',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              marginBottom: '24px'
            }}>
              Chennai's premier, fully air-conditioned banquet hall hosting weddings, receptions, engagements, birthdays, and corporate events with unmatched hospitality and luxury.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} style={{ color: 'var(--accent-gold)' }} />
              <span style={{ fontSize: '0.9rem', color: '#A89E9F' }}>Timing Slots: 6:00 AM - 2:00 PM | 3:00 PM - 11:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ paddingLeft: '20px' }} className="footer-links-col">
            <h4 style={{
              color: '#FFFFFF',
              fontSize: '1.1rem',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Quick Navigation
            </h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              fontSize: '0.95rem'
            }}>
              <li>
                <button 
                  onClick={() => handleNavClick('home')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  Home & Highlights
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('about')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  About Our Venue
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('services')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  Events & Catering Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('gallery')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  Photo Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('pricing')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  Packages & Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('contact')} 
                  style={{ background: 'none', border: 'none', color: '#A89E9F', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
                  className="footer-link"
                >
                  Enquire & Book
                </button>
              </li>
            </ul>
          </div>

          {/* Direct NAP Contacts */}
          <div>
            <h4 style={{
              color: '#FFFFFF',
              fontSize: '1.1rem',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              marginBottom: '20px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Contact Us
            </h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              fontSize: '0.95rem',
              color: '#A89E9F'
            }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={20} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '3px' }} />
                <span>
                  No.834/596, 1st Floor, Poonamallee High Road, Srinivasar Koil St, Opp. Panchaliyamman, Amaravathi Nagar, Arumbakkam, Chennai, Tamil Nadu 600106
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Phone size={18} style={{ color: 'var(--accent-gold)' }} />
                <a href="tel:+917010162288" style={{ color: '#A89E9F' }} className="footer-link-active">
                  +91 70101 62288
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Mail size={18} style={{ color: 'var(--accent-gold)' }} />
                <a href="mailto:subhampartyhallchennai@gmail.com" style={{ color: '#A89E9F' }} className="footer-link-active">
                  enquiry@subhampartyhall.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold Accent Divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(201, 162, 93, 0.4), transparent)',
          marginBottom: '24px'
        }} />

        {/* Footer Bottom */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          textAlign: 'center',
          fontSize: '0.85rem',
          color: '#8C8081'
        }}>
          <p style={{ color: '#8C8081' }}>
            &copy; {new Date().getFullYear()} Subham Party Hall A/C. All Rights Reserved. Rebranded & Crafted for Luxury Celebrations.
          </p>
          <p style={{ fontSize: '0.75rem', color: '#665C5D' }}>
            Managed near Poonamallee High Road, Arumbakkam, Chennai. Near Panjali Amman Temple.
          </p>
        </div>
      </div>

      <style>{`
        .footer-link:hover {
          color: var(--accent-gold-light) !important;
          transform: translateX(4px);
        }
        .footer-link-active:hover {
          color: #FFFFFF !important;
        }
        @media (max-width: 640px) {
          .footer-links-col {
            padding-left: 0 !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
