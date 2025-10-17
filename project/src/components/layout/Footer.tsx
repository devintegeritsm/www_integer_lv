import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Facebook, Twitter, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="text-2xl font-bold tracking-tight mb-4">
              <Link to="/" className="flex items-center">
                <img 
                  src="https://sky.subnet.lv/ok/www_integer_lv/logo_integer.png" 
                  alt="Integer" 
                  className="h-8 md:h-10"
                />
              </Link>
            </div>
            <p className="text-gray-400 mb-6">
              Providing enterprise software solutions and IT services since 2009. 
              We help businesses transform, optimize, and grow through technology.
            </p>
            {/* <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-blue-700 h-10 w-10 rounded-full flex items-center justify-center transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div> */}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Custom Software Development
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Business Process Automation
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Enterprise System Integration
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Cloud Solutions
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Careers
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Blog
                </Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-white flex items-center transition-colors duration-300">
                  <ArrowRight className="h-4 w-4 mr-2" />
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter to receive updates on our services and industry insights.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 w-full"
              />
              <button
                type="submit"
                className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-r-md transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div> */}
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Integer ITSM. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-white text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms-of-use" className="text-gray-400 hover:text-white text-sm">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-gray-400 hover:text-white text-sm">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;