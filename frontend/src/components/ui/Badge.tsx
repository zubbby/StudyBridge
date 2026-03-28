import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'japan' | 'navy' | 'gold' | 'success' | 'subtle';
  className?: string;
}

const variants = {
  japan:   'bg-brand-red-50 text-brand-red-500 border border-brand-red-100',
  navy:    'bg-brand-navy-50 text-brand-navy-500 border border-brand-navy-100',
  gold:    'bg-brand-gold-50 text-brand-gold-600 border border-brand-gold-200',
  success: 'bg-green-50 text-green-700 border border-green-100',
  subtle:  'bg-gray-100 text-gray-600 border border-gray-200',
};

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'japan', className }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-label-md font-semibold uppercase tracking-widest',
      variants[variant],
      className
    )}
  >
    {children}
  </span>
);