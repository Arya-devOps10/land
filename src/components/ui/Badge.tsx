import React from 'react';

// Define the available visual styles
type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean; // Optional status dot
}

export default function Badge({ 
  children, 
  variant = 'neutral', 
  className = '',
  dot = false 
}: BadgeProps) {
  
  // Style Mapping
  const variants: Record<BadgeVariant, string> = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    error: 'bg-rose-50 text-rose-700 border-rose-100',
    info: 'bg-blue-50 text-blue-700 border-blue-100',
    neutral: 'bg-slate-100 text-slate-600 border-slate-200',
    outline: 'bg-transparent text-slate-500 border-slate-200 border',
  };

  // Dot color mapping
  const dotColors: Record<BadgeVariant, string> = {
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-rose-500',
    info: 'bg-blue-500',
    neutral: 'bg-slate-400',
    outline: 'bg-slate-300',
  };

  return (
    <span className={`
      inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border
      transition-all duration-200
      ${variants[variant]}
      ${className}
    `}>
      {dot && (
        <span className={`h-1.5 w-1.5 rounded-full ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
}