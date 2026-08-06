import { ShieldCheck, Snowflake, Shield, CalendarCheck, Clock, ParkingSquare, Compass, Award } from 'lucide-react';
import SEOManager from '../components/SEOManager';
import weddingStage from '../assets/wedding_stage.png';

const About = ({ setActivePage }) => {
  const highlights = [
    {
      icon: <Snowflake size={28} style={{ color: 'var(--accent-gold)' }} />,
      title: "Always Cool (Fully A/C)",
      desc: "Our high-capacity central cooling units maintain a freezing temperature even during peak summer afternoons."
    },
    {
      icon: <ParkingSquare size={28} style={{ color: 'var(--accent-gold)' }} />,
      title: "Ample Guest Parking",
      desc: "Dedicated secure compound space for up to 10 cars and 80 motorbikes right inside the venue premises."
    },
    {
      icon: <Compass size={28} style={{ color: 'var(--accent-gold)' }} />,
      title: "Central Location",
      desc: "Situated directly on Poonamallee High Road, Arumbakkam. Just 5 minutes from Koyambedu Bus Stand."
    },
    {
      icon: <ShieldCheck size={28} style={{ color: 'var(--accent-gold)' }} />,
      title: "All-in-One Convenience",
      desc: "Get state-of-the-art stage setups, custom floral decorations, sound control systems, and catering under one roof."
    }
  ];

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="About Us" 
        description="Learn about Subham Party Hall A/C, Arumbakkam, Chennai. Read our venue story, capacity details, standard facilities, and booking terms."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">Our Story & Value</span>
          <h2>A Venue of Comfort & Elegance</h2>
          <p>Learn more about how Subham Party Hall A/C has become a premier choice for Chennai celebrations.</p>
        </div>

        {/* Narrative & Image Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '48px',
          alignItems: 'center',
          marginBottom: '80px'
        }}>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '16px', color: 'var(--primary-maroon)' }}>
              Dedicated to Perfect Memories
            </h3>
            <p style={{ marginBottom: '16px', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Established over a decade ago, Subham Party Hall A/C was conceptualized to solve a common problem in Chennai: finding an accessible, air-conditioned, luxury venue that balances premium aesthetics with a mid-market price point.
            </p>
            <p style={{ marginBottom: '16px', fontSize: '1.05rem', lineHeight: 1.7 }}>
              Our team operates with a deep belief in hospitality. From the moment you book, you deal with a single coordinator who takes care of the hall coordination, stage decorating, audio setups, and dining schedules, letting your family focus purely on the joy of the event.
            </p>
            <p style={{ fontSize: '1.05rem', lineHeight: 1.7, fontWeight: 500, color: 'var(--primary-maroon-light)' }}>
              &ldquo;We don't just host events; we coordinate your family's next big day so everything runs flawlessly.&rdquo;
            </p>
          </div>

          <div>
            <img 
              src={weddingStage} 
              alt="Luxury decorated wedding stage" 
              style={{
                width: '100%',
                height: '380px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-medium)',
                border: '1px solid var(--border-gold)'
              }}
            />
          </div>
        </div>

        {/* Highlight Grid */}
        <div style={{ marginBottom: '80px' }}>
          <div className="section-header" style={{ marginBottom: '40px' }}>
            <span className="subtitle">Core Offerings</span>
            <h3>Why Families Choose Us</h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px'
          }}>
            {highlights.map((item, idx) => (
              <div key={idx} className="premium-card" style={{ textAlign: 'left', padding: '24px' }}>
                <div style={{ marginBottom: '16px' }}>{item.icon}</div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--primary-maroon-dark)' }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Capacity Details Table */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '40px 32px',
          boxShadow: 'var(--shadow-subtle)',
          border: '1px solid var(--border-gold)',
          textAlign: 'left'
        }}>
          <h3 style={{ fontSize: '1.75rem', marginBottom: '24px', textAlign: 'center', color: 'var(--primary-maroon)' }}>
            Venue Dimensions & Capacity Blueprint
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '1rem',
              color: 'var(--text-charcoal)'
            }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--accent-gold)' }}>
                  <th style={{ padding: '16px', fontWeight: 700, color: 'var(--primary-maroon-dark)' }}>Feature</th>
                  <th style={{ padding: '16px', fontWeight: 700, color: 'var(--primary-maroon-dark)' }}>Specification</th>
                  <th style={{ padding: '16px', fontWeight: 700, color: 'var(--primary-maroon-dark)' }}>Benefits / Usage</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Main AC Hall Seating</td>
                  <td style={{ padding: '16px' }}>300-350 Seated Guests</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Comfortable chairs with gold-accent silk layouts for audience views.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Floating Capacity</td>
                  <td style={{ padding: '16px' }}>500-550 Guests max</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Ideal for receptions with high batch rotations.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Dining Hall Capacity</td>
                  <td style={{ padding: '16px' }}>60 Guests per batch</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Separate, clean dining space with direct buffet counters.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Bridal / Green Room</td>
                  <td style={{ padding: '16px' }}>1 Private Dressing Suite</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Fully air-conditioned, large vanity mirrors, dress hooks, and private restroom.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Power Backup</td>
                  <td style={{ padding: '16px' }}>100% Generator Backup</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Automatic power switchover ensuring zero interruptions in AC or lighting.</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(42, 42, 42, 0.05)' }}>
                  <td style={{ padding: '16px', fontWeight: 600 }}>Catering Area Rules</td>
                  <td style={{ padding: '16px' }}>In-house & Outside allowed</td>
                  <td style={{ padding: '16px', color: 'var(--text-muted)' }}>Complete flexibility for cooking traditional food or bringing custom cooks.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '32px', textAlign: 'center' }}>
            <button 
              onClick={() => setActivePage('contact')} 
              className="btn btn-gold"
            >
              <span>Schedule a Free Hall Inspection Visit</span>
              <CalendarCheck size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
