
import React, { useEffect } from 'react';
import { ICONS, BUSINESS_DETAILS } from '../constants';
import { Link, useLocation } from 'react-router-dom';

const Services: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Delay slightly to ensure layout is complete
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [hash]);

  const serviceList = [
    {
      id: "emergency",
      title: "Emergency Plumbing",
      desc: "Burst pipes, major leaks, flooding, or sewer back-ups. Available 24/7 with rapid response times to save your property.",
      icon: <ICONS.Emergency />
    },
    {
      id: "hot-water",
      title: "Hot Water Systems",
      desc: "Repair, replacement, and installation of gas, electric, and continuous flow systems. Get your hot water back today.",
      icon: <ICONS.Thermometer />
    },
    {
      id: "leaks",
      title: "Leaky Taps & Toilets",
      desc: "Stop wasting water and money. We fix dripping taps, running toilets, and minor leaks efficiently and neatly.",
      icon: <ICONS.Wrench />
    },
    {
      id: "drains",
      title: "Blocked Drains",
      desc: "High-pressure jetting and CCTV drain inspections to clear even the toughest blockages and prevent future issues.",
      icon: <ICONS.Droplets />
    },
    {
      id: "gas",
      title: "Gas Fitting",
      desc: "Safe gas line installation, leak detection, and appliance fitting. Fully certified gas plumbing for total peace of mind.",
      icon: <ICONS.Check />
    },
    {
      id: "commercial",
      title: "Commercial Plumbing",
      desc: "Tailored solutions for businesses, from retail maintenance to large-scale kitchen plumbing and fit-outs.",
      icon: <ICONS.Phone />
    }
  ];

  return (
    <div>
      <section className="bg-blue-600 py-24 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Services</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">Comprehensive plumbing solutions delivered with precision and a focus on lasting results.</p>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {serviceList.map((service) => (
              <div 
                key={service.id} 
                id={service.id} 
                className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-300 scroll-mt-32"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/contact" className="text-blue-600 font-bold hover:underline">Request this service &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Specialized in Complex Issues</h2>
            <div className="space-y-6 text-slate-400">
               <p className="text-lg">Sometimes the problem isn't obvious. We use advanced diagnostic tools like CCTV cameras and sonic leak detectors to find hidden issues without tearing up your floors unnecessarily.</p>
               <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-white font-medium">
                     <span className="text-blue-500"><ICONS.Check /></span> Non-invasive leak detection
                  </li>
                  <li className="flex items-center gap-3 text-white font-medium">
                     <span className="text-blue-500"><ICONS.Check /></span> Pipe relining and replacement
                  </li>
                  <li className="flex items-center gap-3 text-white font-medium">
                     <span className="text-blue-500"><ICONS.Check /></span> Backflow prevention testing
                  </li>
               </ul>
            </div>
          </div>
          <div className="relative">
             <img 
               src="https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1000" 
               className="rounded-3xl border-4 border-slate-800"
               alt="Advanced plumbing equipment" 
             />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-8">Don't see what you're looking for?</h3>
          <p className="text-lg text-slate-600 mb-10">We handle almost every plumbing-related issue imaginable. Give us a call and we'll let you know if we can help (hint: we usually can).</p>
          <a href={`tel:${BUSINESS_DETAILS.phone}`} className="inline-block bg-blue-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-blue-700 transition-all">
            Talk to an Expert: {BUSINESS_DETAILS.phone}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
