import { type ReactNode } from 'react';
import { Toaster } from 'sonner';

interface LayoutProps {
  children: ReactNode;
}

/**
 * Layout: The master wrapper for the entire application.
 * This is where global providers like Toaster, Context, and 
 * Accessibility features are initialized.
 */
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-900 selection:bg-blue-100">
      
      {/* 1. Global Progress Bar (Visual only, at the top) */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-blue-600/10 z-[100]">
        <div className="h-full bg-blue-600 w-0 transition-all duration-500 ease-out" style={{ width: '0%' }} />
      </div>

      {/* 2. Main Application Flow */}
      {children}

      {/* 3. Global Notifications (Sonner) */}
      <Toaster 
        position="bottom-right"
        expand={false}
        richColors
        closeButton
        toastOptions={{
          style: {
            background: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            padding: '12px 16px',
            fontSize: '14px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)',
          },
        }}
      />

      {/* 4. Accessibility Skip-to-Content link */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white px-4 py-2 rounded-lg shadow-lg border border-slate-200 z-[200] text-sm font-bold text-blue-600"
      >
        Skip to main content
      </a>
      
    </div>
  );
}