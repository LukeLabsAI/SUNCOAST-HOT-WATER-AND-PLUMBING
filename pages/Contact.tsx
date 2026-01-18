
import React from 'react';
import { BUSINESS_DETAILS, ICONS } from '../constants';
import QuoteForm from '../components/QuoteForm';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-slate-900 py-24 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Get in Touch</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">Ready to start? Fill out the form or call us directly for an immediate response across the Sunshine Coast.</p>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
               <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Information</h2>
                  <p className="text-lg text-slate-600 mb-8">Austin and the team at {BUSINESS_DETAILS.name} are proud to serve the Sunshine Coast QLD community with expert plumbing and hot water solutions.</p>
                  
                  <div className="space-y-6">
                    <a href={`tel:${BUSINESS_DETAILS.phone}`} className="flex items-center gap-6 group">
                       <div className="w-16 h-16 bg-white shadow-md rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <ICONS.Phone />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Call Anytime</p>
                          <p className="text-2xl font-bold text-slate-900">{BUSINESS_DETAILS.phone}</p>
                       </div>
                    </a>

                    <div className="flex items-center gap-6 group">
                       <div className="w-16 h-16 bg-white shadow-md rounded-2xl flex items-center justify-center text-blue-600">
                          <ICONS.Clock />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Availability</p>
                          <p className="text-2xl font-bold text-slate-900">24/7 Emergency Service</p>
                       </div>
                    </div>

                    <div className="flex items-center gap-6 group">
                       <div className="w-16 h-16 bg-white shadow-md rounded-2xl flex items-center justify-center text-blue-600">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email Us</p>
                          <p className="text-2xl font-bold text-slate-900">{BUSINESS_DETAILS.email}</p>
                       </div>
                    </div>
                  </div>
               </div>

               <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ICONS.Droplets />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">Sunshine Coast Dispatch</h4>
                  <p className="mb-6 opacity-90 leading-relaxed">Located on the Sunshine Coast? Calling is the fastest way to secure an expert plumber. Our average arrival time for local emergencies is under 60 minutes.</p>
                  <a href={`tel:${BUSINESS_DETAILS.phone}`} className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-all">
                    Urgent Callout &rarr;
                  </a>
               </div>
            </div>

            <div className="animate-in slide-in-from-right duration-700">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
