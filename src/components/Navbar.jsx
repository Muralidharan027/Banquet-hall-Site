import { useState } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';

const Navbar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'pricing', label: 'Pricing & Packages' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
      borderBottom: '1px solid var(--border-gold)',
      boxShadow: 'var(--shadow-subtle)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '80px'
      }}>
        {/* Brand Logo / Text */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
        >
          <span style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--primary-maroon)',
            letterSpacing: '0.5px',
            lineHeight: 1.1
          }}>
            Subham Party Hall
          </span>
          <span style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: 'var(--accent-gold-dark)',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginTop: '2px'
          }}>
            Always Cool &bull; Always Elegant
          </span>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-menu">
          <ul style={{
            display: 'flex',
            listStyle: 'none',
            gap: '24px',
            fontSize: '0.95rem',
            fontWeight: 500
          }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: activePage === link.id ? 'var(--primary-maroon)' : 'var(--text-charcoal)',
                    fontWeight: activePage === link.id ? 700 : 500,
                    cursor: 'pointer',
                    padding: '8px 4px',
                    position: 'relative',
                    transition: 'var(--transition-fast)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem'
                  }}
                >
                  {link.label}
                  {activePage === link.id && (
                    <span style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      height: '2px',
                      backgroundColor: 'var(--accent-gold)'
                    }} />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <button 
            onClick={() => handleNavClick('contact')} 
            className="btn btn-primary"
            style={{ padding: '10px 20px', fontSize: '0.875rem' }}
          >
            <Calendar size={16} />
            <span>Book Hall</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--primary-maroon)',
            cursor: 'pointer',
            display: 'none'
          }}
          className="mobile-toggle"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="glass" style={{
          position: 'absolute',
          top: '80px',
          left: 0,
          width: '100%',
          borderBottom: '1px solid var(--border-gold)',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-medium)'
        }}>
          <ul style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: activePage === link.id ? 'var(--primary-maroon)' : 'var(--text-charcoal)',
                    fontWeight: activePage === link.id ? 700 : 500,
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 0',
                    borderBottom: '1px solid rgba(42, 42, 42, 0.04)'
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <a 
              href="tel:+917010162288" 
              className="btn btn-secondary" 
              style={{ flex: 1, padding: '12px', fontSize: '0.9rem' }}
            >
              <Phone size={16} />
              Call Now
            </a>
            <button 
              onClick={() => handleNavClick('contact')} 
              className="btn btn-primary" 
              style={{ flex: 1, padding: '12px', fontSize: '0.9rem' }}
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}

      {/* Responsive Inline CSS overrides for Mobile Toggle */}
      <style>{`
        @media (max-width: 991px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-toggle {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
