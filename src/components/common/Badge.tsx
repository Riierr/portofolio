import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'cyan' | 'indigo' | 'purple' | 'emerald' | 'amber' | 'slate';
  dot?: boolean;
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'cyan',
  dot = false,
  className = '',
  size = 'md',
}) => {
  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
  };

  const variantStyles = {
    cyan: 'bg-sky-50 text-sky-700 border-sky-200/80 shadow-xs',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/80 shadow-xs',
    purple: 'bg-purple-50 text-purple-700 border-purple-200/80 shadow-xs',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 shadow-xs',
    amber: 'bg-amber-50 text-amber-800 border-amber-200/80 shadow-xs',
    slate: 'bg-slate-100 text-slate-700 border-slate-200 shadow-xs',
  };

  const dotColors = {
    cyan: 'bg-sky-500',
    indigo: 'bg-indigo-500',
    purple: 'bg-purple-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    slate: 'bg-slate-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border backdrop-blur-md transition-colors ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColors[variant]}`}
          />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${dotColors[variant]}`} />
        </span>
      )}
      {children}
    </span>
  );
};
