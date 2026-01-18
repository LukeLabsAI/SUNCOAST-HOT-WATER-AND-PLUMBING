
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_DETAILS, ICONS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="bg-blue-600 text-white text-xs md:text-sm py-2 px-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-[10px] sm:text-xs">
            <ICONS.Clock /> {BUSINESS_DETAILS.availability}
          </span>
          <span className="hidden sm:flex items-center gap-1">
             {BUSINESS_DETAILS.address}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline opacity-70">Email: {BUSINESS_DETAILS.email}</span>
          <a href={`tel:${BUSINESS_DETAILS.phone}`} className="font-bold flex items-center gap-1 hover:text-blue-200 transition-colors">
            <ICONS.Phone /> {BUSINESS_DETAILS.phone}
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <ICONS.MascotLogo className="h-12 w-auto" />
              <span className="text-lg md:text-xl font-extrabold text-blue-900 tracking-tight leading-none uppercase">
                SUNCOAST <br className="hidden md:block" />
                <span className="text-blue-600 text-sm md:text-base font-bold">HOT WATER & PLUMBING</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path)
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:text-blue-600'
                } px-1 py-2 text-sm font-semibold transition-all duration-200`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200 active:scale-95"
            >
              Get a Quote
            </Link>
          </div>

          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <ICONS.X /> : <ICONS.Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 py-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`${
                  isActive(link.path)
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-slate-600 hover:bg-slate-50'
                } block px-3 py-4 rounded-md text-base font-semibold`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-blue-600 text-white px-3 py-4 rounded-md text-base font-bold mt-4"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
