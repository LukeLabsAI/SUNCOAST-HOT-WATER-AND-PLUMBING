
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_DETAILS, ICONS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <ICONS.MascotLogo className="h-10 w-auto brightness-110" />
              <span className="text-xl font-extrabold text-white tracking-tight leading-none uppercase">
                SUNCOAST <br />
                <span className="text-blue-500 text-xs">HOT WATER & PLUMBING</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium 24/7 plumbing and hot water services for residential and commercial properties. We pride ourselves on punctuality, professionalism, and permanent solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Our Services</Link></li>
              <li><Link to="/reviews" className="hover:text-blue-400 transition-colors">Reviews</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Request Quote</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Popular Services</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services#emergency" className="hover:text-blue-400 transition-colors">Emergency Plumbing</Link></li>
              <li><Link to="/services#hot-water" className="hover:text-blue-400 transition-colors">Hot Water Systems</Link></li>
              <li><Link to="/services#leaks" className="hover:text-blue-400 transition-colors">Leak Detection</Link></li>
              <li><Link to="/services#drains" className="hover:text-blue-400 transition-colors">Blocked Drains</Link></li>
              <li><Link to="/services#gas" className="hover:text-blue-400 transition-colors">Gas Fitting</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <div className="text-blue-500"><ICONS.Phone /></div>
                <a href={`tel:${BUSINESS_DETAILS.phone}`} className="font-bold text-white hover:text-blue-400">{BUSINESS_DETAILS.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-blue-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
                <a href={`mailto:${BUSINESS_DETAILS.email}`} className="hover:text-blue-400">{BUSINESS_DETAILS.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="text-blue-500"><ICONS.Clock /></div>
                <span>Available 24/7 for Emergencies</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-xs opacity-60">
          <p>© {new Date().getFullYear()} {BUSINESS_DETAILS.name}. All rights reserved. Licenses available upon request.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
