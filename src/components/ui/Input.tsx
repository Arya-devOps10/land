import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  helperText?: string;
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, helperText, fullWidth = true, className = '', ...props }, ref) => {
    
    // Base container styles
    const containerStyles = `${fullWidth ? 'w-full' : 'w-auto'} flex flex-col gap-1.5`;

    // Input-specific styles based on state
    const inputBaseStyles = `
      flex h-11 items-center rounded-xl border bg-white px-4 text-sm 
      transition-all duration-200 outline-none
      placeholder:text-slate-400
      disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500
      ${error 
        ? 'border-rose-500 focus:ring-4 focus:ring-rose-500/10' 
        : 'border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10'
      }
      ${icon ? 'pl-11' : ''}
    `;

    return (
      <div className={containerStyles}>
        {/* Label */}
        {label && (
          <label className="text-sm font-bold text-slate-700 ml-1">
            {label}
          </label>
        )}

        <div className="relative">
          {/* Icon (Optional) */}
          {icon && (
            <div className={`
              absolute left-4 top-1/2 -translate-y-1/2 transition-colors
              ${error ? 'text-rose-500' : 'text-slate-400 group-focus-within:text-blue-500'}
            `}>
              {icon}
            </div>
          )}

          <input
            ref={ref}
            className={`${inputBaseStyles} ${fullWidth ? 'w-full' : ''} ${className}`}
            {...props}
          />
        </div>

        {/* Error or Helper Text */}
        {error ? (
          <p className="text-xs font-medium text-rose-500 ml-1 mt-0.5">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-slate-500 ml-1 mt-0.5">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;