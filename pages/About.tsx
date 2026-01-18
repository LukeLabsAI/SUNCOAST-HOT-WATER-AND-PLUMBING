
import React from 'react';
import { Link } from 'react-router-dom';
import { ICONS, BUSINESS_DETAILS } from '../constants';

const About: React.FC = () => {
  return (
    <div>
      <section className="bg-slate-900 py-24 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">About Our Team</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">Reliable. Professional. Local. We've been serving the community for years with one goal: quality service that lasts.</p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=1000" 
              alt="Plumber at work" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-8 -right-8 bg-blue-600 p-8 rounded-3xl text-white shadow-xl z-20 hidden md:block">
               <span className="block text-5xl font-extrabold mb-1">10+</span>
               <span className="text-blue-100 font-bold uppercase tracking-widest text-sm">Years Experience</span>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">Our Story</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">The Trusted Choice for Local Plumbing</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded on the principles of honesty and hard work, {BUSINESS_DETAILS.name} began with a commitment to helping neighbors in their hour of need. 
              Today, we are a full-service team capable of handling major commercial projects and quick residential fixes with the same level of care.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-slate-900">Fully Licensed</h4>
                  <p className="text-sm text-slate-500">Every tech is a qualified professional.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-slate-900">24/7 Support</h4>
                  <p className="text-sm text-slate-500">Day or night, we pick up the phone.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-slate-900">Upfront Pricing</h4>
                  <p className="text-sm text-slate-500">No surprises when the bill arrives.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><ICONS.Check /></div>
                <div>
                  <h4 className="font-bold text-slate-900">Quality Work</h4>
                  <p className="text-sm text-slate-500">We fix it right the first time.</p>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Link to="/contact" className="inline-block bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-all">
                Work With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-16">Why Choose Us?</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-white shadow-md rounded-full flex items-center justify-center mx-auto text-blue-600 mb-6">
                    <ICONS.Clock />
                 </div>
                 <h4 className="text-xl font-bold">Reliability</h4>
                 <p className="text-slate-600">When we say we'll be there, we'll be there. Our reputation is built on punctuality and clear communication.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-white shadow-md rounded-full flex items-center justify-center mx-auto text-blue-600 mb-6">
                    <ICONS.Wrench />
                 </div>
                 <h4 className="text-xl font-bold">Expertise</h4>
                 <p className="text-slate-600">From the latest hot water tech to traditional pipework, our expertise covers the full spectrum of modern plumbing.</p>
              </div>
              <div className="space-y-4">
                 <div className="w-16 h-16 bg-white shadow-md rounded-full flex items-center justify-center mx-auto text-blue-600 mb-6">
                    <ICONS.Emergency />
                 </div>
                 <h4 className="text-xl font-bold">Responsiveness</h4>
                 <p className="text-slate-600">Emergency plumbing doesn't wait. Our 24/7 service ensures you have a solution immediately available.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default About;
