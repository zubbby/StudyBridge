import React from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Study Bridge Logo - White bold SVG version
 * Used across the site as the primary logo mark
 */
export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  width = 40, 
  height = 40 
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 600 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g fill="currentColor" stroke="currentColor" strokeWidth="20">
        {/* S letter - made bolder with stroke */}
        <path 
          d="M1854 1586 c-55 -39 -33 -109 45 -145 27 -13 52 -30 55 -37 9 -24 -22 -37 -73 -31 -44 5 -50 4 -55 -16 -7 -29 9 -37 80 -37 75 0 114 24 114 71 0 47 -17 69 -77 95 -40 18 -53 29 -51 42 3 14 14 17 56 16 52 -2 53 -1 50 25 -3 24 -6 26 -63 29 -41 2 -67 -2 -81 -12z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* B letter - made bolder with stroke */}
        <path 
          d="M2030 1572 c0 -26 2 -28 35 -24 l35 4 0 -116 0 -116 36 0 35 0 -3 116 -3 115 35 -3 c32 -3 35 0 38 25 l3 27 -105 0 -106 0 0 -28z M2270 1482 c0 -111 1 -120 23 -140 34 -32 125 -31 155 1 18 19 21 36 24 140 l3 117 -32 0 -32 0 -3 -112 -3 -113 -29 -3 c-16 -2 -32 2 -37 10 -5 7 -9 59 -9 116 l0 102 -30 0 -30 0 0 -118z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bridge/arch element */}
        <path 
          d="M2510 2538 c-186 -231 -305 -331 -517 -435 l-113 -55 0 -48 0 -48 43 5 c23 2 167 7 320 11 l278 7 -3 -93 -3 -92 103 0 102 0 0 95 0 95 268 0 268 0 -2 -95 -3 -95 105 0 104 0 0 93 0 92 212 -6 c117 -4 260 -8 317 -10 l104 -3 1 45 1 44 -110 55 c-214 108 -320 194 -507 413 -62 73 -113 134 -115 136 -1 2 -22 -18 -45 -45 -23 -27 -91 -99 -150 -160 -78 -79 -105 -113 -97 -121 8 -8 8 -13 0 -17 -6 -4 -11 -2 -11 4 0 5 -15 23 -32 39 l-33 30 -28 -27 -28 -26 -139 142 c-77 79 -147 157 -157 173 -10 16 -20 29 -23 28 -3 0 -52 -59 -110 -131z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

export default Logo;
