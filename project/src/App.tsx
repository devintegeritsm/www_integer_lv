import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import Partnership from './components/sections/Partnership';
import CaseStudies from './components/sections/CaseStudies';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import CookieNotice from './components/ui/CookieNotice';
import PrivacyPolicy from './components/pages/PrivacyPolicy';
import TermsOfUse from './components/pages/TermsOfUse';
import CookiePolicy from './components/pages/CookiePolicy';
import ScrollRestoration from './components/ui/ScrollRestoration';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <CaseStudies />
      <Partnership />
      <Contact />
    </>
  );
}

function App() {
  useEffect(() => {
    // Update page title
    document.title = 'Integer.lv | Enterprise Software Solutions';
    
    // Add smooth scrolling behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const href = this.getAttribute('href');
        if (href) {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
    
    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', function (e) {
          e.preventDefault();
        });
      });
    };
  }, []);

  return (
    <Router>
      <div className="font-sans antialiased">
        <ScrollRestoration />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
        <CookieNotice />
      </div>
    </Router>
  );
}

export default App;