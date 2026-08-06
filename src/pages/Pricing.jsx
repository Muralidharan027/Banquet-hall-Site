import { useState } from 'react';
import { BadgePercent, Star, Sparkles, Trophy, Check, Calculator, MessageSquare } from 'lucide-react';
import SEOManager from '../components/SEOManager';

const Pricing = () => {
  // Budget Estimator states
  const [guests, setGuests] = useState(150);
  const [cateringTier, setCateringTier] = useState('veg-std');
  const [decorTier, setDecorTier] = useState('std');

  // Rates definitions
  const hallRent = 45000; // Flat AC hall rent per slot
  
  const cateringRates = {
    'none': { label: 'Self Catering (Hall Only)', rate: 0 },
    'veg-std': { label: 'Standard Veg Buffet', rate: 250 },
    'veg-prem': { label: 'Premium Veg (Live Counters)', rate: 400 },
    'nonveg-std': { label: 'Standard Veg + Non-Veg Buffet', rate: 450 }
  };

  const decorRates = {
    'basic': { label: 'Basic Floral Backdrop & Carpet', rate: 15000 },
    'std': { label: 'Theme Floral Stage + LED Spotlights', rate: 30000 },
    'luxury': { label: 'Luxury South Indian Mandap & Grand Entrance', rate: 60000 }
  };

  // Math
  const cateringCost = cateringRates[cateringTier].rate * guests;
  const decorCost = decorRates[decorTier].rate;
  const estimatedTotal = hallRent + cateringCost + decorCost;

  // WhatsApp Integration message
  const getWhatsAppMessage = () => {
    const text = `Hi Subham Party Hall A/C! I generated a custom budget estimate on your website calculator:
- Guest Count: ${guests}
- Catering Selected: ${cateringRates[cateringTier].label}
- Stage Decor Selected: ${decorRates[decorTier].label}
- Hall Booking Slot Charge: Rs. ${hallRent.toLocaleString('en-IN')}
-------------------------------------
*Estimated Total Value: Rs. ${estimatedTotal.toLocaleString('en-IN')}*

Please let me know if you have slots open and can send a custom final proposal.`;
    return `https://wa.me/917010162288?text=${encodeURIComponent(text)}`;
  };

  const packageCards = [
    {
      title: "Silver Package",
      icon: <Star size={24} style={{ color: '#8E2438' }} />,
      price: "Rs. 75,000",
      desc: "Perfect for intimate birthday parties, family get-togethers, and seminars.",
      features: [
        "Fully A/C Hall Access (1 Slot)",
        "Basic Stage Decoration (Balloons/Florals)",
        "Standard Audio & Microphone Setup",
        "Separate Batch Dining Hall",
        "Generator Backup (Fuel charges extra)",
        "Ample Bike & Car Parking"
      ]
    },
    {
      title: "Gold Package",
      icon: <Trophy size={24} style={{ color: 'var(--accent-gold)' }} />,
      price: "Rs. 1,35,000",
      isPopular: true,
      desc: "Our most requested package. Ideal for engagements and medium wedding receptions.",
      features: [
        "Fully A/C Hall Access (1 Slot)",
        "Premium In-house Decoration (LED + Florals)",
        "Professional Sound & Spotlight Systems",
        "Pure Veg Standard Buffet (150 Plates)",
        "100% Free Power Generator Backup",
        "Private Bridal Changing Room",
        "Event Supervisor Coordination"
      ]
    },
    {
      title: "Diamond Package",
      icon: <Sparkles size={24} style={{ color: 'var(--accent-gold)' }} />,
      price: "Rs. 2,10,000",
      desc: "Complete luxury treatment for grand Chennai weddings and receptions.",
      features: [
        "Fully A/C Hall Access (Double Slots)",
        "Grand Luxury Mandap & Entrance Decor",
        "Elite Audio & DJ Light Configuration",
        "Veg & Non-Veg Premium Buffet (200 Plates)",
        "Unlimited Power Generator Backup",
        "Bridal Changing Room & Groom Suite",
        "Dedicated Catering Staff Support"
      ]
    }
  ];

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="Packages & Pricing" 
        description="View pricing plans and packages at Subham Party Hall A/C, Arumbakkam. Use our interactive budget estimator to calculate catering, decor, and hall rent."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">Pricing Options</span>
          <h2>Clear & Transparent Packages</h2>
          <p>Choose one of our popular event packages, or design a customized estimate using our budget tool below.</p>
        </div>

        {/* Package Card Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          marginBottom: '80px'
        }}>
          {packageCards.map((pkg, idx) => (
            <div
              key={idx}
              className="premium-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: pkg.isPopular ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                boxShadow: pkg.isPopular ? 'var(--shadow-premium)' : 'var(--shadow-subtle)',
                backgroundColor: '#FFFFFF',
                textAlign: 'left'
              }}
            >
              {pkg.isPopular && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: 'var(--accent-gold)',
                  color: '#FFFFFF',
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}>
                  Most Popular
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                {pkg.icon}
                <h3 style={{ fontSize: '1.5rem', color: 'var(--primary-maroon-dark)', margin: 0 }}>
                  {pkg.title}
                </h3>
              </div>

              <div style={{ margin: '8px 0 24px 0' }}>
                <span style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--primary-maroon)' }}>
                  {pkg.price}
                </span>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}> / onwards</span>
              </div>

              <p style={{ marginBottom: '24px', fontSize: '0.95rem', flexGrow: 1 }}>{pkg.desc}</p>

              {/* Bullet Features */}
              <ul style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                marginBottom: '32px',
                borderTop: '1px solid rgba(42, 42, 42, 0.05)',
                paddingTop: '24px'
              }}>
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                    <Check size={16} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href={`https://wa.me/917010162288?text=${encodeURIComponent(`Hi Subham Party Hall! I'm interested in booking the ${pkg.title}. Please let me know the availability.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${pkg.isPopular ? 'btn-gold' : 'btn-secondary'}`}
                style={{ width: '100%', textAlign: 'center' }}
              >
                Book {pkg.title}
              </a>
            </div>
          ))}
        </div>

        {/* Budget Estimator Widget */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '48px 40px',
          boxShadow: 'var(--shadow-subtle)',
          border: '1px solid var(--border-gold)',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', justifyContent: 'center', textAlign: 'center' }}>
            <Calculator size={32} style={{ color: 'var(--primary-maroon)' }} />
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-maroon-dark)', margin: 0 }}>
              Interactive Budget Estimator
            </h3>
          </div>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px auto', fontSize: '1.05rem' }}>
            Adjust the sliders and selects below to configure a custom package estimate based on your exact catering and decoration preferences.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px'
          }}>
            {/* Input Side */}
            <div>
              {/* Slider for guests */}
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>1. Guest count:</span>
                  <span style={{ color: 'var(--primary-maroon)', fontWeight: 700 }}>{guests} Guests</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--primary-maroon)',
                    cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '6px' }}>
                  <span>50 Guests</span>
                  <span>500 Guests</span>
                </div>
              </div>

              {/* Catering Select */}
              <div className="form-group" style={{ marginBottom: '28px' }}>
                <label className="form-label">2. Catering preference:</label>
                <select
                  value={cateringTier}
                  onChange={(e) => setCateringTier(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-ivory)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1rem'
                  }}
                >
                  {Object.keys(cateringRates).map((key) => (
                    <option key={key} value={key}>
                      {cateringRates[key].label} {cateringRates[key].rate > 0 ? `(Rs. ${cateringRates[key].rate}/plate)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Decor Select */}
              <div className="form-group">
                <label className="form-label">3. Stage Decor preference:</label>
                <select
                  value={decorTier}
                  onChange={(e) => setDecorTier(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-light)',
                    backgroundColor: 'var(--bg-ivory)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1rem'
                  }}
                >
                  {Object.keys(decorRates).map((key) => (
                    <option key={key} value={key}>
                      {decorRates[key].label} (Rs. {decorRates[key].rate.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Calculations Output */}
            <div style={{
              backgroundColor: '#FAF7F2',
              border: '1px solid var(--border-gold)',
              borderRadius: 'var(--radius-md)',
              padding: '32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <h4 style={{ fontSize: '1.25rem', color: 'var(--primary-maroon-dark)', marginBottom: '20px', borderBottom: '1px solid var(--border-gold)', paddingBottom: '12px' }}>
                  Estimate Summary
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.95rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Daily Hall Rent (A/C inclusive):</span>
                    <strong>Rs. {hallRent.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Catering Cost ({guests} x Rs. {cateringRates[cateringTier].rate}):</span>
                    <strong>Rs. {cateringCost.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Custom Decoration Charge:</span>
                    <strong>Rs. {decorCost.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div style={{
                  marginTop: '24px',
                  borderTop: '2px solid var(--primary-maroon)',
                  paddingTop: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontSize: '1.1rem', fontWeight: 700 }}>Estimated Total:</span>
                  <span style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary-maroon)' }}>
                    Rs. {estimatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', display: 'block', marginTop: '8px', fontStyle: 'italic' }}>
                  *Prices are indicative and subject to tax / seasonal changes. Contact owner for final deals.
                </span>
              </div>

              <a
                href={getWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{ width: '100%', marginTop: '32px', display: 'flex', justifyContent: 'center' }}
              >
                <MessageSquare size={18} />
                <span>Send Estimate to WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
