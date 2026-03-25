import { useEffect,type ReactNode } from 'react';

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '7xl' | 'full';
  className?: string;
}

/**
 * PageWrapper: The standard container for all view-level components.
 * Handles entrance animations, browser titles, and layout constraints.
 */
export default function PageWrapper({ 
  children, 
  title = 'GeoLedger', 
  maxWidth = '7xl', 
  className = '' 
}: PageWrapperProps) {
  
  // Update document title on mount
  useEffect(() => {
    document.title = `${title} | Digital Land Registry`;
    window.scrollTo(0, 0); // Reset scroll on navigation
  }, [title]);

  const maxWidthClasses = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div 
      id="main-content"
      className={`
        mx-auto px-4 sm:px-6 lg:px-8
        animate-in fade-in slide-in-from-bottom-3 duration-500 ease-out
        ${maxWidthClasses[maxWidth]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}