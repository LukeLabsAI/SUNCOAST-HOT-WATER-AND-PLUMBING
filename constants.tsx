
import React from 'react';

export const BUSINESS_DETAILS = {
  name: "Suncoast Hot Water and Plumbing",
  phone: "0419 033 844",
  email: "jkteis@gmail.com",
  availability: "24/7 Emergency Service",
  address: "Proudly serving the Sunshine Coast, QLD and surrounding areas"
};

export const REVIEWS = [
  {
    name: "Christine Cella",
    rating: 5,
    comment: "Great service, leaky pipe, came almost immediately, fixed the pipe and fitted my new water filter no fuss. Thanks Austin."
  },
  {
    name: "Helene Michaels",
    rating: 5,
    comment: "Used them domestically and commercially. Efficient, professional, clean and tidy. Highly recommend."
  },
  {
    name: "Nadine",
    rating: 5,
    comment: "Replaced our hot water system. Professional, reliable, turned up on time."
  },
  {
    name: "Jake Cairns",
    rating: 5,
    comment: "Amazing service, very professional and punctual."
  },
  {
    name: "Daniel Borzillo",
    rating: 5,
    comment: "Excellent service, neat, tidy, punctual and professional."
  }
];

export const ICONS = {
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
  ),
  Star: ({ filled }: { filled?: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#fbbf24" : "none"} stroke={filled ? "#fbbf24" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
  ),
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
  ),
  Emergency: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
  ),
  Wrench: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
  ),
  Droplets: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>
  ),
  Thermometer: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>
  ),
  MascotLogo: ({ className }: { className?: string }) => (
    <svg className={className} width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Red Noodle Arms */}
      <path d="M15 45 Q 0 40 5 60" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M45 45 Q 60 40 55 60" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" />
      
      {/* White Gloves (Hands) */}
      <circle cx="5" cy="60" r="5" fill="white" stroke="#334155" strokeWidth="1.5" />
      <circle cx="55" cy="60" r="5" fill="white" stroke="#334155" strokeWidth="1.5" />
      
      {/* White Hot Water Cylinder Body */}
      <rect x="18" y="10" width="24" height="60" rx="2" fill="white" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M18 15 Q 30 10 42 15" stroke="#cbd5e1" strokeWidth="2" fill="none" />
      
      {/* Face on the Cylinder */}
      <circle cx="25" cy="28" r="1.5" fill="#334155" />
      <circle cx="35" cy="28" r="1.5" fill="#334155" />
      <path d="M26 36 Q 30 40 34 36" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      
      {/* Decorative Cylinder Lines */}
      <line x1="18" y1="20" x2="42" y2="20" stroke="#f1f5f9" strokeWidth="1" />
      <line x1="18" y1="60" x2="42" y2="60" stroke="#f1f5f9" strokeWidth="1" />
    </svg>
  )
};
