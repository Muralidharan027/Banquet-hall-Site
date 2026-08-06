import { useState, useEffect } from 'react';
import { Shield, Sparkles, MapPin, Users, Award, Star, ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import SEOManager from '../components/SEOManager';

// Import local image assets
import hallHero from '../assets/hall_hero.png';
import weddingStage from '../assets/wedding_stage.png';
import banquetSeating from '../assets/banquet_seating.png';
import cateringBuffet from '../assets/catering_buffet.png';

const Home = ({ setActivePage }) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [guestCount, setGuestCount] = useState(150);

  const heroSlides = [
    {
      image: hallHero,
      title: "Where Chennai Celebrates in Comfort & Style",
      desc: "Fully air-conditioned luxury banquet hall in Arumbakkam, tailored for unforgettable weddings, receptions, and birthday celebrations."
    },
    {
      image: weddingStage,
      title: "Elegant Mandap & Stage Custom Decorations",
      desc: "Experience exquisite flower and lighting setups handcrafted by our team to represent your family's unique celebration story."
    },
    {
      image: banquetSeating,
      title: "Spacious Seating & Premium Dinings",
      desc: "Accommodate up to 350 seated or 550 floating guests with dedicated dining zones serving delicious traditional cuisines."
    },
    {
      image: cateringBuffet,
      title: "In-House Gourmet Catering Services",
      desc: "Treat your guests to fine culinary experiences prepared by professional chefs. Fresh local ingredients, pure vegetarian and non-vegetarian choices."
    }
  ];

  // Auto-scroll hero banner
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  const handleNextHero = () => {
    setHeroIndex((heroIndex + 1) % heroSlides.length);
  };

  const handlePrevHero = () => {
    setHeroIndex((heroIndex - 1 + heroSlides.length) % heroSlides.length);
  };

  // Seating calculator logic
  const getSeatingRecommendation = (count) => {
    if (count <= 60) {
      return {
        layout: "Banquet Style (Intimate Seating)",
        description: "Perfect for close family dinners, intimate birthday parties, and corporate dining. Features spacious round tables with luxury seats.",
        stage: "Small decorated stage with photo booth backdrop",
        dining: "Adjoining dining section open concurrently",
        capacity: "Very comfortable with plenty of free movement space."
      };
    } else if (count <= 150) {
      return {
        layout: "Cluster / Round-Table Format",
        description: "Ideal for engagements, corporate seminars, and pre-wedding celebrations. Allows easy interaction and dining directly at guest tables.",
        stage: "Medium themed stage with full audio setup",
        dining: "Separate dining floor utilized in batches",
        capacity: "Highly active layout fostering networking and conversation."
      };
    } else if (count <= 300) {
      return {
        layout: "Traditional Theater / Row Seating",
        description: "Standard layout for traditional Chennai weddings and receptions. Maximizes seating capacity facing the main stage/mandap.",
        stage: "Grand mandap stage with professional lighting and background florals",
        dining: "Dedicated dining hall serving 60+ guests per batch",
        capacity: "Fits all guests comfortably with a central aisle for entry."
      };
    } else {
      return {
        layout: "Floating Guest Format",
        description: "Best for grand receptions and massive birthday bashes. Mixes theater seating at the front with tall cocktail tables and standing spaces in the back.",
        stage: "Premium stage mandap with wide coverage and ramp",
        dining: "Dedicated dining hall serving continuous buffet batches",
        capacity: "Optimized for high-turnover guest counts up to 550 overall."
      };
    }
  };

  const recommendation = getSeatingRecommendation(guestCount);

  // Review quotes
  const reviews = [
    {
      name: "Rajesh Kumar",
      type: "Wedding Reception",
      stars: 5,
      text: "We hosted our son's wedding reception here. The AC was absolutely freezing in Chennai's heat, which all our guests appreciated! The in-house decor was fantastic, and the stage looked extremely premium. Highly recommended banquet hall in Arumbakkam."
    },
    {
      name: "Sowmya Srinivasan",
      type: "1st Birthday Party",
      stars: 5,
      text: "Beautiful party hall. The parking facility fits many bikes and cars easily. The catering was delicious—all vegetarian dishes had authentic South Indian tastes. Staff was very helpful throughout the function."
    },
    {
      name: "Aravind Swamy",
      type: "Engagement Ceremony",
      stars: 5,
      text: "Conveniently located right near Poonamallee High Road in Arumbakkam. Hall is modern with soft gold lighting. Price is very reasonable compared to the premium look they deliver. Booking process was quick and easy."
    }
  ];

  return (
    <div>
      <SEOManager 
        title="Where Chennai Celebrates" 
        description="Book Subham Party Hall A/C in Arumbakkam, Chennai. Fully air-conditioned banquet venue for weddings, engagements, birthdays, and corporate events. Premium catering and decor."
      />

      {/* Hero Banner Section */}
      <section style={{ position: 'relative', height: '620px', overflow: 'hidden' }}>
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `linear-gradient(rgba(30, 20, 22, 0.5), rgba(30, 20, 22, 0.85)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: idx === heroIndex ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: idx === heroIndex ? 1 : 0,
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <div className="container">
              <div style={{ maxWidth: '750px', color: '#FFFFFF', textAlign: 'left' }} className="animate-fade-in-up">
                <span style={{
                  color: 'var(--accent-gold-light)',
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  display: 'inline-block',
                  marginBottom: '16px',
                  borderBottom: '2px solid var(--accent-gold)',
                  paddingBottom: '4px'
                }}>
                  Always Cool &bull; Always Premium
                </span>
                <h1 style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '3.75rem',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  marginBottom: '20px',
                  lineHeight: 1.15
                }}>
                  {slide.title}
                </h1>
                <p style={{
                  fontSize: '1.25rem',
                  color: '#E0D8D9',
                  marginBottom: '32px',
                  lineHeight: 1.5
                }}>
                  {slide.desc}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
                  <button 
                    onClick={() => setActivePage('contact')} 
                    className="btn btn-gold"
                  >
                    <span>Check Availability</span>
                    <ArrowRight size={18} />
                  </button>
                  <button 
                    onClick={() => setActivePage('gallery')} 
                    className="btn btn-white"
                  >
                    <span>View Gallery</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Nav Arrows */}
        <button
          onClick={handlePrevHero}
          style={{
            position: 'absolute',
            left: '24px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(30, 20, 22, 0.4)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#FFFFFF',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            cursor: 'pointer',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'var(--transition-fast)'
          }}
          className="hero-arrow"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNextHero}
          style={{
            position: 'absolute',
            right: '24px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(30, 20, 22, 0.4)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#FFFFFF',
            borderRadius: '50%',
            width: '48px',
            height: '48px',
            cursor: 'pointer',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'var(--transition-fast)'
          }}
          className="hero-arrow"
        >
          <ChevronRight size={24} />
        </button>

        {/* Carousel Dots */}
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '12px',
          zIndex: 10
        }}>
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: idx === heroIndex ? 'var(--accent-gold)' : 'rgba(255,255,255,0.4)',
                border: 'none',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            />
          ))}
        </div>
      </section>

      {/* Trust & Stats Bar */}
      <section style={{
        backgroundColor: '#1E1416',
        color: '#FFFFFF',
        padding: '24px 0',
        borderBottom: '2px solid var(--accent-gold)'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '24px',
            textAlign: 'center'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <Star size={24} fill="var(--accent-gold)" color="var(--accent-gold)" />
                <span style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>4.7</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: '#A89E9F', textTransform: 'uppercase', letterSpacing: '1px' }}>Google Rating</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <Award size={24} style={{ color: 'var(--accent-gold)' }} />
                <span style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>10+ Years</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: '#A89E9F', textTransform: 'uppercase', letterSpacing: '1px' }}>Of Service Excellence</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <Users size={24} style={{ color: 'var(--accent-gold)' }} />
                <span style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>350+</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: '#A89E9F', textTransform: 'uppercase', letterSpacing: '1px' }}>Seating Capacity</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                <Sparkles size={24} style={{ color: 'var(--accent-gold)' }} />
                <span style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-serif)' }}>500+</span>
              </div>
              <span style={{ fontSize: '0.85rem', color: '#A89E9F', textTransform: 'uppercase', letterSpacing: '1px' }}>Events Hosted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-ivory)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
            {/* Visual Block */}
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                top: '-16px',
                left: '-16px',
                width: '100%',
                height: '100%',
                border: '2px solid var(--accent-gold)',
                borderRadius: 'var(--radius-md)',
                zIndex: 1
              }} />
              <img
                src={weddingStage}
                alt="Subham Party Hall stage mandap"
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-medium)',
                  position: 'relative',
                  zIndex: 2
                }}
              />
            </div>

            {/* Text Block */}
            <div style={{ textAlign: 'left' }}>
              <span style={{ color: 'var(--accent-gold-dark)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Welcome to Subham Party Hall</span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '8px', marginBottom: '24px' }}>Elegant Venues Near Poonamallee High Road</h2>
              <p style={{ marginBottom: '16px', fontSize: '1.05rem', lineHeight: 1.7 }}>
                Nestled centrally in Arumbakkam, Chennai, Subham Party Hall A/C offers a luxurious event venue combining traditional South Indian hospitality with modern comforts. Our state-of-the-art air conditioning, spacious stage, and separate dining hall ensure your family's next big day is celebrated in pure luxury.
              </p>
              <p style={{ marginBottom: '32px', fontSize: '1.05rem', lineHeight: 1.7 }}>
                Whether you are planning a grand wedding, a lively reception, an intimate birthday bash, or corporate functions, we offer an all-in-one solution featuring customizable decorations, top-tier audio systems, and gourmet catering.
              </p>
              <button 
                onClick={() => setActivePage('about')} 
                className="btn btn-primary"
              >
                <span>Learn More About Us</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services cards */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFFFFF', borderTop: '1px solid rgba(42, 42, 42, 0.04)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Our Offerings</span>
            <h2>Host Any Celebration in Comfort</h2>
            <p>From intimate family gatherings to grand wedding events, we provide top-tier settings tailored to your specifications.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px'
          }}>
            {/* Weddings Card */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textAlign: 'left' }}>
              <img src={weddingStage} alt="Wedding Setup" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '24px' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Weddings & Receptions</h3>
              <p style={{ marginBottom: '24px', flexGrow: 1 }}>Celebrate your love story on a grand, air-conditioned stage with floral designs, a luxury red-carpet aisle, and excellent sound systems for classical rituals.</p>
              <button onClick={() => setActivePage('services')} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--primary-maroon)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                View Details <ArrowRight size={16} />
              </button>
            </div>

            {/* Birthdays Card */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textAlign: 'left' }}>
              <img src={hallHero} alt="Birthday decoration" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '24px' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Birthdays & Family Gatherings</h3>
              <p style={{ marginBottom: '24px', flexGrow: 1 }}>Host vibrant themes, balloon decorations, cake cutting, and music functions. Space for up to 350 seated guests with delightful food setups.</p>
              <button onClick={() => setActivePage('services')} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--primary-maroon)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                View Details <ArrowRight size={16} />
              </button>
            </div>

            {/* Catering Card */}
            <div className="premium-card" style={{ display: 'flex', flexDirection: 'column', height: '100%', textAlign: 'left' }}>
              <img src={cateringBuffet} alt="Catering services" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '24px' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Gourmet Catering & Dining</h3>
              <p style={{ marginBottom: '24px', flexGrow: 1 }}>Treat your guests to authentic local vegetarian dishes or custom international buffets. Managed dining hall fits batches smoothly.</p>
              <button onClick={() => setActivePage('services')} style={{ alignSelf: 'flex-start', background: 'none', border: 'none', color: 'var(--primary-maroon)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                View Details <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Seating Calculator Widget (Interactive) */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Interactive Venue Planner</span>
            <h2>Optimize Your Seating Layout</h2>
            <p>Input your estimated guest count below, and our system will dynamically recommend the most comfortable hall configuration.</p>
          </div>

          <div className="premium-card" style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', padding: '40px', textAlign: 'left' }}>
            {/* Control Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--primary-maroon)' }}>Estimate Layout</h3>
              <div className="form-group" style={{ marginBottom: '32px' }}>
                <label className="form-label" style={{ fontSize: '0.9rem', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Estimated Guests:</span>
                  <span style={{ color: 'var(--primary-maroon)', fontWeight: 700, fontSize: '1.1rem' }}>{guestCount} Guests</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="450"
                  step="10"
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value))}
                  style={{
                    width: '100%',
                    accentColor: 'var(--primary-maroon)',
                    cursor: 'pointer',
                    height: '6px',
                    borderRadius: '3px'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '8px' }}>
                  <span>20 Guests (Min)</span>
                  <span>450 Guests (Max capacity)</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle size={20} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-charcoal)' }}>Air Condition Coverage:</h4>
                    <p style={{ fontSize: '0.9rem' }}>100% capacity chilled at all times with multiple heavy-duty cooling ducts.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <CheckCircle size={20} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-charcoal)' }}>Separate Dining Area:</h4>
                    <p style={{ fontSize: '0.9rem' }}>Prevents food aroma inside the main hall, maintaining freshness.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendations Output Display */}
            <div style={{
              backgroundColor: '#FAF7F2',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              border: '1px solid var(--border-gold)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--accent-gold-dark)',
                  letterSpacing: '1px',
                  display: 'block',
                  marginBottom: '8px'
                }}>
                  Recommended Setup:
                </span>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--primary-maroon-dark)', marginBottom: '12px' }}>
                  {recommendation.layout}
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-charcoal)', marginBottom: '16px', lineHeight: 1.5 }}>
                  {recommendation.description}
                </p>

                <div style={{
                  borderTop: '1px dashed var(--border-gold)',
                  paddingTop: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.85rem'
                }}>
                  <div>
                    <strong style={{ color: 'var(--primary-maroon)' }}>Stage Setup:</strong> {recommendation.stage}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--primary-maroon)' }}>Dining Service:</strong> {recommendation.dining}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--primary-maroon)' }}>Hall Comfort:</strong> {recommendation.capacity}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setActivePage('contact')} 
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '24px' }}
              >
                Book This Setup
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Review Carousel */}
      <section style={{ padding: '80px 0', backgroundColor: '#FFFFFF' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Testimonials</span>
            <h2>Loved by Families in Chennai</h2>
            <p>Read honest reviews from organizers who hosted functions at Subham Party Hall.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}>
            {reviews.map((rev, idx) => (
              <div key={idx} className="premium-card" style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                  ))}
                </div>
                <div className="quote-icon">&ldquo;</div>
                <p style={{ fontSize: '0.975rem', fontStyle: 'italic', marginBottom: '24px', flexGrow: 1, lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
                  {rev.text}
                </p>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-maroon-dark)' }}>{rev.name}</h4>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: 600, textTransform: 'uppercase' }}>
                    Hosted: {rev.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Google Map Section */}
      <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-ivory)', borderTop: '1px solid rgba(42, 42, 42, 0.04)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            {/* NAP Info */}
            <div style={{ textAlign: 'left' }}>
              <span style={{ color: 'var(--accent-gold-dark)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Visit Our Hall</span>
              <h2 style={{ fontSize: '2.5rem', marginTop: '8px', marginBottom: '20px' }}>Prime Central Location in Chennai</h2>
              <p style={{ marginBottom: '24px', fontSize: '1.05rem', lineHeight: 1.6 }}>
                Our hall is strategically located on <strong>Poonamallee High Road</strong> in <strong>Arumbakkam</strong>, directly opposite the famous <strong>Panchaliyamman Temple</strong>. This highly accessible location makes it easy for guests arriving from Koyambedu Bus Stand, Vadapalani, or Aminjikarai to reach the hall in minutes.
              </p>
              
              <div style={{
                backgroundColor: '#FFFFFF',
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                borderLeft: '4px solid var(--accent-gold)',
                boxShadow: 'var(--shadow-subtle)',
                marginBottom: '32px'
              }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '8px', color: 'var(--primary-maroon-dark)' }}>Address details for navigation:</h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-charcoal)', lineHeight: 1.5 }}>
                  No.834/596, 1st Floor, Poonamallee High Road, Srinivasar Koil St, Opp. Panchaliyamman, Amaravathi Nagar, Arumbakkam, Chennai, Tamil Nadu 600106
                </p>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <a 
                  href="https://maps.app.goo.gl/EvfBvy7AVYFAitm87"
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-primary"
                >
                  <MapPin size={18} />
                  <span>Get Directions</span>
                </a>
                <button 
                  onClick={() => setActivePage('contact')} 
                  className="btn btn-secondary"
                >
                  Book a Visit
                </button>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div style={{
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-medium)',
              border: '2px solid var(--border-gold)',
              height: '400px'
            }}>
              <iframe
                title="Subham Party Hall Google Map Location"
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
        </div>
      </section>
    </div>
  );
};

export default Home;
