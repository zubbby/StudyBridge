import React from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Study Bridge Logo - Image version
 * Used across the site as the primary logo mark
 */
export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  width = 48, 
  height = 48 
}) => {
  return (
    <img
      src="/logo.png"
      alt="Study Bridge Logo"
      width={width}
      height={height}
      className={`object-contain ${className}`}
    />
  );
};

export default Logo;
