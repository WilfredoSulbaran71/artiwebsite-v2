import React from 'react';
import logoImg from '../assets/images/artiwebsite_logo_1781984509768.jpg';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 48 }: LogoProps) {
  return (
    <div 
      className={`relative flex items-center justify-center select-none overflow-hidden rounded-full border border-neutral-800 bg-black ${className}`} 
      style={{ width: size, height: size }}
    >
      <img
        src={logoImg}
        alt="Artiwebsite Logo"
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.08]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

