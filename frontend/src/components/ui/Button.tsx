import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { ButtonVariant, ButtonSize } from '@/types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-red-500 text-white shadow-button hover:bg-brand-red-600 active:bg-brand-red-700 focus-visible:ring-brand-red-500/30',
  secondary:
    'bg-brand-navy-500 text-white hover:bg-brand-navy-600 active:bg-brand-navy-700 focus-visible:ring-brand-navy-500/30',
  ghost:
    'bg-transparent text-brand-navy-500 hover:bg-brand-navy-50 active:bg-brand-navy-100 focus-visible:ring-brand-navy-500/30',
  outline:
    'border-2 border-brand-navy-500 text-brand-navy-500 bg-transparent hover:bg-brand-navy-500 hover:text-white focus-visible:ring-brand-navy-500/30',
  gold:
    'bg-brand-gold-500 text-white shadow-gold hover:bg-brand-gold-600 active:bg-brand-gold-700 focus-visible:ring-brand-gold-500/30',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm:  'h-9  px-4  text-body-sm  gap-1.5 rounded-lg',
  md:  'h-11 px-6  text-body-md  gap-2   rounded-xl',
  lg:  'h-13 px-8  text-body-lg  gap-2.5 rounded-xl',
  xl:  'h-15 px-10 text-body-xl  gap-3   rounded-2xl',
};

const LoadingSpinner = () => (
  <svg
    className="h-4 w-4 animate-spin"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      children,
      className,
      disabled,
      as: Tag = 'button',
      href,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center font-semibold',
      'transition-all duration-200 ease-smooth',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      'select-none whitespace-nowrap',
      variantStyles[variant],
      sizeStyles[size],
      fullWidth && 'w-full',
      className
    );

    const content = (
      <>
        {isLoading ? <LoadingSpinner /> : leftIcon}
        {children}
        {!isLoading && rightIcon}
      </>
    );

    if (Tag === 'a' && href) {
      return (
        <motion.a
          href={href}
          target={target}
          rel={rel}
          className={baseClasses}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-disabled={disabled}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref}
        className={baseClasses}
        disabled={disabled || isLoading}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        aria-busy={isLoading}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';