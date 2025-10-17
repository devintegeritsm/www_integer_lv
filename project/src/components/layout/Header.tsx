import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <img 
                src="https://sky.subnet.lv/ok/www_integer_lv/logo_integer.png" 
                alt="Integer" 
                className="h-8 md:h-10"
              />
            </a>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="text-gray-700 hover:text-blue-700 font-medium transition-colors"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-gray-700 hover:text-blue-700 font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#case-studies"
              className="text-gray-700 hover:text-blue-700 font-medium transition-colors"
            >
              Case Studies
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-blue-700 font-medium transition-colors"
            >
              About
            </a>
            <Button variant="primary" onClick={scrollToContact}>Contact Us</Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-700 focus:outline-none"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Toggle menu</span>
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="pt-2 pb-4 space-y-1 px-4 sm:px-6 lg:px-8">
            <a
              href="/"
              className="block py-2 text-gray-700 hover:text-blue-700 font-medium"
            >
              Home
            </a>
            <a
              href="#services"
              className="block py-2 text-gray-700 hover:text-blue-700 font-medium"
            >
              Services
            </a>
            <a
              href="#case-studies"
              className="block py-2 text-gray-700 hover:text-blue-700 font-medium"
            >
              Case Studies
            </a>
            <a
              href="#about"
              className="block py-2 text-gray-700 hover:text-blue-700 font-medium"
            >
              About
            </a>
            <div className="pt-2">
              <Button variant="primary" className="w-full" onClick={scrollToContact}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;