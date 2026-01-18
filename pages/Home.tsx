
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_DETAILS, ICONS, REVIEWS } from '../constants';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-24 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=2070" 
            alt="Plumbing work background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/90 to-slate-900"></div>
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 bg-blue-600/10 text-blue-400 px-4 py-2 rounded-full border border-blue-400/30 text-sm font-bold uppercase tracking-wider mx-auto">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              24/7 Emergency Response
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              Suncoast's #1 Expert in <br/>
              <span className="text-blue-500">Hot Water & Plumbing.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              From burst pipes at midnight to high-efficiency hot water upgrades, we deliver professional service you can trust. Locally owned and standing by.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <a 
                href={`tel:${BUSINESS_DETAILS.phone}`} 
                className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-full font-bold text-xl transition-all shadow-2xl hover:shadow-blue-900/40 active:scale-95"
              >
                <ICONS.Phone /> Call {BUSINESS_DETAILS.phone}
              </a>
              <Link 
                to="/contact" 
                className="flex items-center justify-center gap-3 bg-white hover:bg-slate-100 text-slate-900 px-10 py-5 rounded-full font-bold text-xl transition-all shadow-xl active:scale-95"
              >
                Get a Fast Quote
              </Link>
            </div>

            <div className="flex items-center justify-center gap-8 md:gap-16 pt-12 flex-wrap">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">5.0</span>
                <div className="flex text-amber-400">
                  <ICONS.Star filled /> <ICONS.Star filled /> <ICONS.Star filled /> <ICONS.Star filled /> <ICONS.Star filled />
                </div>
                <span className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Google Rating</span>
              </div>
              <div className="hidden sm:block h-12 w-px bg-slate-700"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">24/7</span>
                <span className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Availability</span>
              </div>
              <div className="hidden sm:block h-12 w-px bg-slate-700"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-white">Fixed</span>
                <span className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-20 items-center grayscale opacity-60">
           <span className="text-xl font-bold text-slate-400">Master Plumbers Assoc.</span>
           <span className="text-xl font-bold text-slate-400">Fully Licensed</span>
           <span className="text-xl font-bold text-slate-400">Insured & Bonded</span>
           <span className="text-xl font-bold text-slate-400">Local Family Owned</span>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-16">Fast Help for Any Issue</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
              <div className="mb-6 inline-block p-4 rounded-2xl bg-red-50 text-red-600 group-hover:scale-110 transition-transform">
                <ICONS.Emergency />
              </div>
              <h4 className="text-2xl font-bold mb-4">Emergency Repair</h4>
              <p className="text-slate-600 mb-6">Burst pipes, major leaks, or overflowing toilets? We arrive fast to prevent costly water damage.</p>
              <Link to="/services#emergency" className="text-blue-600 font-bold flex items-center justify-center gap-2 hover:gap-3 transition-all">Learn More &rarr;</Link>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
              <div className="mb-6 inline-block p-4 rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform">
                <ICONS.Thermometer />
              </div>
              <h4 className="text-2xl font-bold mb-4">Hot Water Systems</h4>
              <p className="text-slate-600 mb-6">Waking up to a cold shower? We repair and install gas, electric, and solar hot water units same-day.</p>
              <Link to="/services#hot-water" className="text-blue-600 font-bold flex items-center justify-center gap-2 hover:gap-3 transition-all">Learn More &rarr;</Link>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
              <div className="mb-6 inline-block p-4 rounded-2xl bg-slate-50 text-slate-600 group-hover:scale-110 transition-transform">
                <ICONS.Wrench />
              </div>
              <h4 className="text-2xl font-bold mb-4">Maintenance</h4>
              <p className="text-slate-600 mb-6">Routine checks for residential and commercial properties. Tap repairs, gas leaks, and more.</p>
              <Link to="/services#leaks" className="text-blue-600 font-bold flex items-center justify-center gap-2 hover:gap-3 transition-all">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="text-left max-w-2xl">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Testimonials</h2>
              <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">What Our Customers Say</h3>
            </div>
            <Link to="/reviews" className="bg-slate-100 hover:bg-slate-200 px-8 py-4 rounded-full font-bold transition-all text-slate-900">View All Reviews</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REVIEWS.slice(0, 3).map((review, i) => (
              <div key={review.name} className={`bg-slate-50 p-8 rounded-2xl border border-slate-100 ${i === 2 ? 'hidden lg:block' : ''}`}>
                <div className="flex text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => <ICONS.Star key={i} filled />)}
                </div>
                <p className="text-slate-700 italic mb-6">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">{review.name}</h5>
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-widest">Verified Customer</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8">Need Help Right Now?</h2>
           <p className="text-xl text-blue-100 mb-12">We are standing by 24 hours a day, 7 days a week. Don't let a small leak turn into a flood.</p>
           <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href={`tel:${BUSINESS_DETAILS.phone}`} className="bg-white text-blue-600 hover:bg-slate-100 px-10 py-5 rounded-full font-bold text-2xl shadow-2xl transition-all active:scale-95">
                Call {BUSINESS_DETAILS.phone}
              </a>
              <Link to="/contact" className="bg-blue-800 text-white hover:bg-blue-900 px-10 py-5 rounded-full font-bold text-2xl border border-blue-400/30 transition-all">
                Request Service
              </Link>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
