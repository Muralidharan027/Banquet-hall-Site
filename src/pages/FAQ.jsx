import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import SEOManager from '../components/SEOManager';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqItems = [
    {
      q: "Where is Subham Party Hall located and how accessible is it?",
      a: "We are located at No.834/596, 1st Floor, Poonamallee High Road, Srinivasar Koil St, Opp. Panchaliyamman, Amaravathi Nagar, Arumbakkam, Chennai. The hall is directly on Poonamallee High Road, making it extremely accessible by taxi, auto, and bus. The Koyambedu Bus Terminus is just 5 minutes away, and the Arumbakkam metro station is also nearby."
    },
    {
      q: "What is the guest capacity of the A/C hall and dining hall?",
      a: "Our main air-conditioned banquet hall can seat 300 to 350 guests comfortably in row seating. For floating events like wedding receptions, the hall accommodates up to 550 guests rotating. The dedicated dining hall can seat 60 guests concurrently per batch for sit-down buffet or banana-leaf meals."
    },
    {
      q: "Are we allowed to bring outside caterers and decorators?",
      a: "Yes! We offer complete flexibility. You can choose our full-service in-house catering (both pure vegetarian and non-vegetarian menus are available) and floral decor, or you can bring your own external caterers and decoration team. There are no royalty charges for bringing outside caterers."
    },
    {
      q: "What are the timing slots for event bookings?",
      a: "We offer two primary daily slots for events:\n- Morning/Day Slot: 6:00 AM to 2:00 PM\n- Evening/Night Slot: 3:00 PM to 11:00 PM\nIf your event requires double slots (e.g., traditional wedding with morning marriage and evening reception), you can book both slots consecutively."
    },
    {
      q: "How much advance payment is required for confirmation?",
      a: "To confirm your booking, we require an advance payment of 50% of the estimated hall rental. The remaining 50% balance must be settled at least 7 days before the scheduled event date. Please contact us directly via call or WhatsApp to check slot availability and block dates."
    },
    {
      q: "Do you have backup electricity during power failures?",
      a: "Absolutely. We have a heavy-duty, 100% generator backup system that automatically switches over within seconds during power grid failures. This ensures your event lighting, sound system, and central air conditioning run completely uninterrupted."
    },
    {
      q: "What parking spaces are available for guests?",
      a: "We have dedicated compound parking inside the premises that can accommodate up to 10 cars and 80 motorbikes safely. Additionally, there is safe off-street parking nearby for extra vehicles during larger gatherings."
    }
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="FAQ" 
        description="Frequently Asked Questions about Subham Party Hall A/C, Arumbakkam, Chennai. Read about booking slot timings, catering guidelines, parking, and rates."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">Got Questions?</span>
          <h2>Frequently Asked Questions</h2>
          <p>Read through our common booking policies and guidelines to plan your event smoothly.</p>
        </div>

        {/* FAQ Accordion List */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-md)',
                  border: isOpen ? '1px solid var(--accent-gold)' : '1px solid var(--border-light)',
                  boxShadow: isOpen ? 'var(--shadow-medium)' : 'var(--shadow-subtle)',
                  overflow: 'hidden',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {/* Question Toggle Header */}
                <button
                  onClick={() => handleToggle(idx)}
                  style={{
                    width: '100%',
                    padding: '24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    color: isOpen ? 'var(--primary-maroon-dark)' : 'var(--text-charcoal)'
                  }}
                >
                  <span style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <HelpCircle size={20} style={{ color: isOpen ? 'var(--primary-maroon)' : 'var(--accent-gold)', flexShrink: 0 }} />
                    {item.q}
                  </span>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: isOpen ? 'rgba(142,36,56,0.1)' : 'rgba(201,162,93,0.1)',
                    color: isOpen ? 'var(--primary-maroon)' : 'var(--accent-gold-dark)',
                    transition: 'var(--transition-fast)'
                  }}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>

                {/* Answer Box */}
                {isOpen && (
                  <div style={{
                    padding: '0 24px 24px 56px',
                    color: 'var(--text-muted)',
                    fontSize: '0.975rem',
                    lineHeight: 1.6,
                    borderTop: '1px solid rgba(42, 42, 42, 0.03)',
                    paddingTop: '16px',
                    whiteSpace: 'pre-line',
                    textAlign: 'left'
                  }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
