import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Gallery from './pages/Gallery';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import { Phone, MessageSquare } from 'lucide-react';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'services':
        return <Services setActivePage={setActivePage} />;
      case 'gallery':
        return <Gallery />;
      case 'pricing':
        return <Pricing />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <>
      {/* Header Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>

      {/* Footer Navigation */}
      <Footer setActivePage={setActivePage} />

      {/* Sticky Mobile Contact Bar */}
      <div className="sticky-mobile-bar">
        <a 
          href="tel:+917010162288" 
          className="sticky-bar-link sticky-call"
        >
          <Phone size={18} />
          <span>Call Now</span>
        </a>
        <a 
          href="https://wa.me/917010162288?text=Hi%20Subham%20Party%20Hall%20A/C!%20I%20would%20like%20to%20enquire%20about%20booking%20the%20hall%20for%20an%20event." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="sticky-bar-link sticky-whatsapp"
        >
          <MessageSquare size={18} />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </>
  );
}

export default App;
