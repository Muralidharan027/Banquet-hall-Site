import { Heart, Gift, Briefcase, Users2, ChefHat, Palette, ArrowRight } from 'lucide-react';
import SEOManager from '../components/SEOManager';

// Import local image assets
import hallHero from '../assets/hall_hero.png';
import weddingStage from '../assets/wedding_stage.png';
import banquetSeating from '../assets/banquet_seating.png';
import cateringBuffet from '../assets/catering_buffet.png';

const Services = ({ setActivePage }) => {
  const eventServices = [
    {
      icon: <Heart size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: weddingStage,
      title: "Weddings & Receptions",
      tagline: "Celebrate Your Eternal Vows in Style",
      desc: "Our grand stage, majestic mandap designs, and central air-conditioning provide a breathtaking setting for traditional wedding rituals and elegant evening receptions. Features a wide central aisle, customized spot lighting, and professional sound systems.",
      details: ["A/C cooling optimized for heavy silks", "Private luxury bridal changing rooms", "Batched dining hall access for 60+ guests", "Seating capacity up to 350 guests"]
    },
    {
      icon: <Gift size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: hallHero,
      title: "Birthday Parties",
      tagline: "Vibrant & Fun Birthday Gatherings",
      desc: "Perfect for kids' themed birthdays or milestone celebrations. Our hall hosts colorful balloon arches, custom backdrop setups, cake-cutting tables, and sound facilities for lively musical entertainment.",
      details: ["Flexible layouts for games & activities", "Themed decoration packages", "Buffet tables optimized for kids", "Professional DJ/audio systems available"]
    },
    {
      icon: <Briefcase size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: banquetSeating,
      title: "Corporate Events",
      tagline: "Seamless Seminars & Launches",
      desc: "Host business meetings, corporate dinners, award ceremonies, and seminars. We provide high-bandwidth power configurations, sound systems for speakers, and separate dining facilities for business lunches.",
      details: ["Acoustically balanced speaker layouts", "Projector & presentation stage spacing", "Professional batch dining arrangements", "Ample parking for executives"]
    },
    {
      icon: <Users2 size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: hallHero,
      title: "Family Functions & Engagements",
      tagline: "Gather Your Loved Ones Together",
      desc: "Perfect for engagements, seemantham (baby showers), thread ceremonies, and family gatherings. We accommodate intimate crowds with cozy setups, maintaining a warm, celebratory atmosphere.",
      details: ["Cozy, cluster-style table layouts", "Traditional pooja setups on stage", "Separate photography spots", "Special senior citizen comfort zones"]
    },
    {
      icon: <ChefHat size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: cateringBuffet,
      title: "Gourmet Catering Services",
      tagline: "Authentic South Indian & International Tastes",
      desc: "Our expert culinary partners prepare fresh, mouth-watering menu selections. From traditional banana-leaf meals to modern international buffet layouts, we manage all dining workflows seamlessly.",
      details: ["Vegetarian & Non-Vegetarian menus", "Traditional banana leaf sitting services", "Clean modern buffet configurations", "Live specialty counters (Dosa, Chaat)"]
    },
    {
      icon: <Palette size={32} style={{ color: 'var(--accent-gold)' }} />,
      image: weddingStage,
      title: "Custom Decorations",
      tagline: "Immersive Floral & Lighting Designs",
      desc: "Our in-house design coordinators bring your aesthetic dreams to life. We specialize in luxury flower work, LED stage backdrops, entrance pathways, and custom selfie booths.",
      details: ["Fresh flowers (Marigold, Rose, Jasmine)", "Modern LED spotlight layouts", "Themed fabrics and chair layouts", "Custom entrance welcome boards"]
    }
  ];

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="Our Services" 
        description="Explore the range of functions hosted at Subham Party Hall A/C, Arumbakkam. From wedding receptions and birthday parties to catering and decor services."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">What We Do</span>
          <h2>Tailored Event Service Packages</h2>
          <p>Explore our main event services, custom catering menus, and spectacular interior layouts designed for absolute comfort.</p>
        </div>

        {/* Services Showcase Cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '64px'
        }}>
          {eventServices.map((service, idx) => (
            <div 
              key={idx}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '40px',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-md)',
                padding: '40px',
                boxShadow: 'var(--shadow-subtle)',
                border: '1px solid var(--border-light)',
                flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse',
                textAlign: 'left'
              }}
              className="service-block"
            >
              {/* Image Column */}
              <div style={{ order: idx % 2 === 0 ? 1 : 2 }}>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  style={{
                    width: '100%',
                    height: '320px',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-medium)',
                    border: '1px solid var(--border-gold)'
                  }}
                />
              </div>

              {/* Text Column */}
              <div style={{ order: idx % 2 === 0 ? 2 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  {service.icon}
                  <h3 style={{ fontSize: '1.75rem', color: 'var(--primary-maroon-dark)', margin: 0 }}>
                    {service.title}
                  </h3>
                </div>
                <h4 style={{
                  fontSize: '1rem',
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--accent-gold-dark)',
                  fontWeight: 600,
                  marginBottom: '16px'
                }}>
                  {service.tagline}
                </h4>
                <p style={{ marginBottom: '24px', fontSize: '1.025rem', lineHeight: 1.6 }}>
                  {service.desc}
                </p>

                {/* Bullet Points */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '32px'
                }}>
                  {service.details.map((detail, dIdx) => (
                    <div key={dIdx} style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.9rem' }}>
                      <div style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent-gold)', borderRadius: '50%' }} />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '16px' }}>
                  <button 
                    onClick={() => setActivePage('contact')} 
                    className="btn btn-primary"
                  >
                    Enquire / Book
                  </button>
                  <button 
                    onClick={() => setActivePage('pricing')} 
                    className="btn btn-secondary"
                  >
                    View Packages
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .service-block {
            padding: 24px !important;
            gap: 24px !important;
          }
          .service-block > div {
            order: initial !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Services;
