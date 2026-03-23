import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  dark?: boolean;
}

export default function Logo({ className = '', dark = false }: LogoProps) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
        S
      </div>
      <span className={`font-bold text-xl tracking-tight ${dark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        Skill<span className="text-primary">Platform</span>
      </span>
    </Link>
  );
}
