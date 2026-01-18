
import React from 'react';
// Fix: Import BUSINESS_DETAILS from constants to resolve the reference error on line 49.
import { REVIEWS, ICONS, BUSINESS_DETAILS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <div>
      <section className="bg-slate-50 py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Customer Success</h2>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-8">Verified Reviews</h1>
          <div className="flex justify-center items-center gap-4">
             <div className="flex text-amber-400">
               {[...Array(5)].map((_, i) => <ICONS.Star key={i} filled />)}
             </div>
             <span className="text-2xl font-bold text-slate-900">5.0 / 5.0 Rating</span>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all shadow-sm">
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="text-xl font-bold text-slate-900">{review.name}</h4>
                  </div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => <ICONS.Star key={i} filled />)}
                  </div>
               </div>
               <p className="text-lg md:text-xl text-slate-700 leading-relaxed italic">
                 "{review.comment}"
               </p>
               <div className="mt-8 flex items-center gap-2 text-green-600 text-sm font-bold uppercase tracking-widest">
                  <ICONS.Check /> Verified Local Customer
               </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-6">Experience the Difference</h3>
          <p className="text-lg text-slate-400 mb-10">We've helped hundreds of local residents and businesses. Become our next success story.</p>
          <a href={`tel:${BUSINESS_DETAILS.phone}`} className="inline-block bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-700 transition-all">
            Hire Austin & Team
          </a>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
