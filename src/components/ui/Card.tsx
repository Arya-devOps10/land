import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  border?: boolean;
}

export default function Card({ 
  children, 
  className = '', 
  onClick, 
  hoverable = false,
  padding = 'md',
  border = true
}: CardProps) {
  
  // Padding mapping
  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-5 md:p-6',
    lg: 'p-8 md:p-10',
  };

  const baseStyles = `
    bg-white rounded-2xl shadow-sm overflow-hidden transition-all duration-300
    ${border ? 'border border-slate-200' : 'border-none'}
    ${hoverable ? 'hover:shadow-md hover:border-blue-200 cursor-pointer translate-y-0 hover:-translate-y-1' : ''}
    ${onClick ? 'active:scale-[0.98]' : ''}
  `;

  return (
    <div 
      onClick={onClick}
      className={`${baseStyles} ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  );
}

// Sub-components for better organization
Card.Header = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`border-b border-slate-100 mb-4 pb-4 ${className}`}>
    {children}
  </div>
);

Card.Footer = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`border-t border-slate-100 mt-4 pt-4 bg-slate-50/50 -mx-6 -mb-6 px-6 py-4 ${className}`}>
    {children}
  </div>
);