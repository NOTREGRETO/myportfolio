import React from 'react';

const TechsolacesLogo = ({ className = "w-full h-full" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logo-grad-blue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="logo-grad-silver" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      
      {/* Left Silver/Blue Bar */}
      <path 
        d="M25 35 L45 35 L40 45 L20 45 Z" 
        fill="url(#logo-grad-silver)" 
        stroke="white" 
        strokeWidth="0.5"
      />
      <path 
        d="M25 55 L45 55 L40 65 L20 65 Z" 
        fill="url(#logo-grad-blue)" 
        opacity="0.8"
      />

      {/* Main Stylized T structure */}
      <path 
        d="M48 35 H75 C78 35 80 37 80 40 V42 H60 V75 L50 85 V35 H48 Z" 
        fill="url(#logo-grad-blue)" 
      />
      <path 
        d="M52 28 H75 C82 28 88 34 88 41 V45 H83 V41 C83 37 80 33 75 33 H52 V28 Z" 
        fill="url(#logo-grad-blue)" 
      />
      
      {/* Middle Vertical Beam */}
      <path 
        d="M48 35 V75 L45 78 V35 H48 Z" 
        fill="url(#logo-grad-silver)"
        opacity="0.5"
      />
    </svg>
  );
};

export default TechsolacesLogo;
