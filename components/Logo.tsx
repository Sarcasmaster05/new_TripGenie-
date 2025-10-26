
import React from 'react';

const Logo: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{stopColor: '#87CEEB', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#F0E68C', stopOpacity: 1}} />
      </linearGradient>
      <linearGradient id="genieGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor: '#4169E1', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#1E90FF', stopOpacity: 1}} />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="48" fill="url(#skyGradient)" stroke="#3a5a40" strokeWidth="2"/>
    <path d="M20 80 Q30 70 40 80 T60 80 T80 80 V90 H20 Z" fill="#228B22" opacity="0.8"/>
    <path d="M10 85 Q25 75 35 85 T55 85 T75 85 L85 85 V90 H10 Z" fill="#3a5a40" opacity="0.9"/>
    <path d="M30 60 L40 40 L50 60 Z" fill="#A0522D" />
    <path d="M60 65 L70 45 L80 65 Z" fill="#A0522D" />
    <path d="M45 50 L55 30 L65 50 Z" fill="#8B4513" />
    
    {/* Genie */}
    <path d="M50, 45 C 40,40 40,20 50,15 C 60,20 60,40 50,45 Z" fill="url(#genieGradient)" />
    <path d="M48, 44 C 40,60 60,60 52,44" fill="url(#genieGradient)" />
    <path d="M50, 40 C 55,55 55,75 50,78 C 45,75 45,55 50,40" fill="url(#genieGradient)" opacity="0.8" />
    
    <circle cx="48" cy="25" r="2" fill="white" />
    <circle cx="52" cy="25" r="2" fill="white" />
  </svg>
);

export default Logo;
