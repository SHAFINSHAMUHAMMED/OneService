import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './routes/Home';
import Reviews from './routes/Reviews';

function App() {
  const location = useLocation();

  useEffect(() => {
    const isReviews = location.pathname.startsWith('/reviews');
    document.title = isReviews
      ? 'Customer Reviews | OneService Appliance Repair Malappuram'
      : 'AC, Refrigerator & Washing Machine Repair in Malappuram | OneService';
    const url = 'https://one-service-blond.vercel.app' + (isReviews ? '/reviews' : '/');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [location.pathname]);

  return (
    <>
      <header className="site-header">
        <div className="brand">
          <img src="/logo.png" alt="OneService logo" className="brand-logo" />
          {/* <div>
            <p className="brand-title">OneService</p>
            <p className="brand-tag">AC Service Professionals</p>
          </div> */}
        </div>

        <nav className="main-nav">
          <a href="/#home">Home</a>
          <a href="/#services">Services</a>
          <a href="/#about">About Us</a>
          <a href="/#contact">Contact</a>
          <Link to="/reviews">Reviews</Link>
        </nav>

        <div className="header-actions">
          <a href="tel:+919645791990" className="btn btn-primary button-with-icon">
            <img src="/call.svg" alt="Call" className="button-icon" />
            Call Now
          </a>
          <a href="https://wa.me/919645791990" target="_blank" rel="noreferrer" className="btn btn-secondary button-with-icon">
            <img src="/whatsapp.svg" alt="WhatsApp" className="button-icon" />
            WhatsApp
          </a>
        </div>
      </header>

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/reviews" element={<Reviews />} />
        </Routes>
      </motion.main>

      <div className="fixed-actions">
        <a href="https://wa.me/919645791990" target="_blank" rel="noreferrer" className="action-btn whatsapp button-with-icon">
          <img src="/whatsapp.svg" alt="WhatsApp" className="button-icon2" />
        </a>
        <a href="tel:+919645791990" className="action-btn call button-with-icon">
          <img src="/call.svg" alt="Call" className="button-icon" />
        </a>
      </div>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-left">
            <p>© {new Date().getFullYear()} OneService. All rights reserved.</p>
          </div>

          <div className="footer-right">
            <p>
              Developed by <a href="https://shafink.onrender.com/" target="_blank" rel="noreferrer">Shafin K</a>
              • Call: <a href="tel:+917560911546">+91 7560911546</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
