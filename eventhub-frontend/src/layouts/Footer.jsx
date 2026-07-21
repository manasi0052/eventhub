import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-100 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <FiCalendar className="h-5 w-5 text-primary-600" />
            <span className="text-sm font-semibold tracking-tight text-neutral-900">
              EventHub
            </span>
            <span className="text-xs text-neutral-500">
              &copy; {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          
          <div className="flex space-x-6 text-xs text-neutral-500">
            <Link to="/about" className="hover:text-primary-600 transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-primary-600 transition-colors">Contact</Link>
            <Link to="/events" className="hover:text-primary-600 transition-colors">Browse Events</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
