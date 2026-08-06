import { useState } from 'react';
import { Search, Eye, X, ZoomIn } from 'lucide-react';
import SEOManager from '../components/SEOManager';

// Import local image assets
import hallHero from '../assets/hall_hero.png';
import weddingStage from '../assets/wedding_stage.png';
import banquetSeating from '../assets/banquet_seating.png';
import cateringBuffet from '../assets/catering_buffet.png';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filters = [
    { id: 'all', label: 'All Photos' },
    { id: 'weddings', label: 'Weddings & Receptions' },
    { id: 'birthdays', label: 'Birthday Celebrations' },
    { id: 'dining', label: 'Dining & Catering' },
    { id: 'decor', label: 'Custom Decorations' }
  ];

  const galleryItems = [
    {
      id: 1,
      image: hallHero,
      category: 'weddings',
      title: 'Grand Hall Wedding Setup',
      desc: 'Elegant seating layout with maroon and gold highlights, ready for guest arrivals.'
    },
    {
      id: 2,
      image: weddingStage,
      category: 'weddings',
      title: 'Premium Stage Mandap Decoration',
      desc: 'Luxurious floral arrangement with warm spotlighting for the bride and groom.'
    },
    {
      id: 3,
      image: banquetSeating,
      category: 'dining',
      title: 'Luxury Guest Seating Arrangement',
      desc: 'Fine tables set with wine red silk clothes and gold seating accessories.'
    },
    {
      id: 4,
      image: cateringBuffet,
      category: 'dining',
      title: 'Gourmet Buffet Catering Station',
      desc: 'copper-finish chafing buffet display presenting fine traditional dishes.'
    },
    {
      id: 5,
      image: weddingStage,
      category: 'decor',
      title: 'Traditional Floral Entrance Archway',
      desc: 'Warm marigold and jasmine decorations setting a celebratory ambiance.'
    },
    {
      id: 6,
      image: hallHero,
      category: 'decor',
      title: 'Chandelier and AC Duct Ceiling Layout',
      desc: 'Modern lighting and cooling layout keeping the entire hall chilled.'
    },
    {
      id: 7,
      image: banquetSeating,
      category: 'birthdays',
      title: 'Mini Hall Setup for Birthdays',
      desc: 'Cozy, round table clusters ideal for kids cake-cutting celebrations.'
    },
    {
      id: 8,
      image: cateringBuffet,
      category: 'birthdays',
      title: 'Dessert Counter Display',
      desc: 'Sweet platters featuring delicious local South Indian delicacies.'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <div style={{ padding: '60px 0', backgroundColor: 'var(--bg-ivory)' }}>
      <SEOManager 
        title="Gallery" 
        description="Browse photos of Subham Party Hall A/C, Arumbakkam, Chennai. View decorated wedding stages, birthday table setups, catering displays, and interior images."
      />

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <span className="subtitle">Visual Tour</span>
          <h2>Explore Subham Party Hall</h2>
          <p>Real photographs of our grand AC hall, wedding stage, dining table layouts, and floral designs.</p>
        </div>

        {/* Filter Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '48px'
        }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              style={{
                padding: '10px 20px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid',
                borderColor: activeFilter === filter.id ? 'var(--primary-maroon)' : 'var(--border-gold)',
                backgroundColor: activeFilter === filter.id ? 'var(--primary-maroon)' : '#FFFFFF',
                color: activeFilter === filter.id ? '#FFFFFF' : 'var(--text-charcoal)',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
              className="gallery-filter-btn"
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Gallery Masonry / Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImg(item)}
              style={{
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-subtle)',
                backgroundColor: '#FFFFFF',
                cursor: 'pointer',
                height: '300px',
                border: '1px solid var(--border-light)'
              }}
              className="gallery-card"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                className="gallery-image"
              />

              {/* Hover overlay */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(142, 36, 56, 0.85)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '24px',
                  color: '#FFFFFF',
                  textAlign: 'center'
                }}
                className="gallery-overlay"
              >
                <ZoomIn size={32} style={{ color: 'var(--accent-gold-light)', marginBottom: '12px' }} />
                <h4 style={{ color: '#FFFFFF', fontSize: '1.2rem', marginBottom: '8px' }}>{item.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', lineHeight: 1.4 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Pop-up Modal */}
        {lightboxImg && (
          <div
            onClick={() => setLightboxImg(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(30, 20, 22, 0.95)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 2000,
              padding: '24px'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxImg(null)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'none',
                border: 'none',
                color: '#FFFFFF',
                cursor: 'pointer'
              }}
            >
              <X size={36} />
            </button>

            {/* Lightbox Content */}
            <div 
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '900px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
              }}
            >
              <img
                src={lightboxImg.image}
                alt={lightboxImg.title}
                style={{
                  maxHeight: '70vh',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                }}
              />
              <div style={{ textAlign: 'center', color: '#FFFFFF', padding: '0 16px' }}>
                <h3 style={{ color: 'var(--accent-gold-light)', fontSize: '1.6rem', marginBottom: '8px' }}>
                  {lightboxImg.title}
                </h3>
                <p style={{ color: '#E0D8D9', fontSize: '1rem' }}>
                  {lightboxImg.desc}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hover Zoom CSS */}
      <style>{`
        .gallery-card:hover .gallery-image {
          transform: scale(1.1);
        }
        .gallery-card:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
};

export default Gallery;
