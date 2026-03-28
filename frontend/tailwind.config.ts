import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // -------------------------------------------------------
      // COLOR TOKENS
      // Primary palette derived from Study Bridge brand identity.
      // Deep navy + warm crimson red + clean white + gold accent.
      // TODO: Replace hex values after logo file is received.
      // -------------------------------------------------------
      colors: {
        brand: {
          // Primary - Deep Navy Blue (authority, trust, academia)
          navy: {
            50:  '#EEF2FF',
            100: '#E0E7FF',
            200: '#C7D2FE',
            300: '#A5B4FC',
            400: '#818CF8',
            500: '#1E2A5E',  // Primary brand navy
            600: '#172050',
            700: '#111842',
            800: '#0B1030',
            900: '#060A20',
          },
          // Secondary - Crimson Red (Japan flag, energy, action)
          red: {
            50:  '#FFF1F2',
            100: '#FFE4E6',
            200: '#FECDD3',
            300: '#FDA4AF',
            400: '#FB7185',
            500: '#BC002D',  // Japan flag red - primary CTA
            600: '#A30028',
            700: '#8A0022',
            800: '#70001C',
            900: '#560015',
          },
          // Accent - Warm Gold (premium, achievement)
          gold: {
            50:  '#FFFBEB',
            100: '#FEF3C7',
            200: '#FDE68A',
            300: '#FCD34D',
            400: '#FBBF24',
            500: '#D4A017',  // Primary gold accent
            600: '#B8860B',
            700: '#9A6F00',
            800: '#7C5900',
            900: '#5F4300',
          },
          // Neutral - Warm grays for text and backgrounds
          white: '#FFFFFF',
          cream: '#FAFAF8',
          muted: '#F4F4F0',
        },
        // Semantic aliases for consistent usage
        primary:   '#1E2A5E',
        secondary: '#BC002D',
        accent:    '#D4A017',
        surface:   '#FAFAF8',
        text: {
          primary:   '#111827',
          secondary: '#4B5563',
          muted:     '#9CA3AF',
          inverse:   '#FFFFFF',
        },
        border: {
          DEFAULT: '#E5E7EB',
          subtle:  '#F3F4F6',
          strong:  '#D1D5DB',
        },
        success: '#059669',
        warning: '#D97706',
        error:   '#DC2626',
        info:    '#2563EB',
      },

      // -------------------------------------------------------
      // TYPOGRAPHY - Poppins System
      // -------------------------------------------------------
      fontFamily: {
        sans: [
          'Poppins',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
      fontSize: {
        // Display scale
        'display-2xl': ['4.5rem',  { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-xl':  ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '700' }],
        'display-lg':  ['3rem',    { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-md':  ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        'display-sm':  ['1.875rem',{ lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
        // Body scale
        'body-xl':     ['1.25rem', { lineHeight: '1.75', letterSpacing: '0' }],
        'body-lg':     ['1.125rem',{ lineHeight: '1.75', letterSpacing: '0' }],
        'body-md':     ['1rem',    { lineHeight: '1.625', letterSpacing: '0' }],
        'body-sm':     ['0.875rem',{ lineHeight: '1.5', letterSpacing: '0.01em' }],
        'body-xs':     ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.02em' }],
        // Label scale
        'label-lg':    ['0.875rem',{ lineHeight: '1.25', letterSpacing: '0.08em', fontWeight: '600' }],
        'label-md':    ['0.75rem', { lineHeight: '1.25', letterSpacing: '0.1em',  fontWeight: '600' }],
        'label-sm':    ['0.625rem',{ lineHeight: '1.25', letterSpacing: '0.12em', fontWeight: '700' }],
      },

      // -------------------------------------------------------
      // SPACING SYSTEM
      // -------------------------------------------------------
      spacing: {
        '4.5':  '1.125rem',
        '13':   '3.25rem',
        '15':   '3.75rem',
        '17':   '4.25rem',
        '18':   '4.5rem',
        '22':   '5.5rem',
        '26':   '6.5rem',
        '30':   '7.5rem',
        '34':   '8.5rem',
        '38':   '9.5rem',
        '42':   '10.5rem',
        '50':   '12.5rem',
        '54':   '13.5rem',
        '58':   '14.5rem',
        '62':   '15.5rem',
        '66':   '16.5rem',
        '70':   '17.5rem',
        '100':  '25rem',
        '120':  '30rem',
        '140':  '35rem',
        '160':  '40rem',
        '180':  '45rem',
        '200':  '50rem',
      },

      // -------------------------------------------------------
      // BORDER RADIUS
      // -------------------------------------------------------
      borderRadius: {
        '2xs': '0.125rem',
        'xs':  '0.25rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },

      // -------------------------------------------------------
      // SHADOWS - premium layered system
      // -------------------------------------------------------
      boxShadow: {
        'card':      '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover':'0 4px 6px rgba(0,0,0,0.05), 0 12px 32px rgba(0,0,0,0.1)',
        'nav':       '0 1px 0 rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.08)',
        'button':    '0 1px 2px rgba(0,0,0,0.1), 0 4px 12px rgba(188,0,45,0.25)',
        'modal':     '0 25px 50px rgba(0,0,0,0.25), 0 10px 20px rgba(0,0,0,0.1)',
        'input':     '0 0 0 3px rgba(188,0,45,0.12)',
        'gold':      '0 4px 16px rgba(212,160,23,0.3)',
        'navy':      '0 4px 24px rgba(30,42,94,0.25)',
        'inset-sm':  'inset 0 1px 2px rgba(0,0,0,0.06)',
      },

      // -------------------------------------------------------
      // ANIMATION & TRANSITIONS
      // -------------------------------------------------------
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      transitionTimingFunction: {
        'spring':   'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth':   'cubic-bezier(0.4, 0, 0.2, 1)',
        'snappy':   'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce':   'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%':   { opacity: '0', transform: 'translateX(32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        'marquee': {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up':        'fade-up 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in':        'fade-in 0.4s ease forwards',
        'slide-in-right': 'slide-in-right 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'scale-in':       'scale-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'float':          'float 3s ease-in-out infinite',
        'pulse-ring':     'pulse-ring 1.5s ease-out infinite',
        'marquee':        'marquee 30s linear infinite',
      },

      // -------------------------------------------------------
      // BACKGROUND IMAGES
      // -------------------------------------------------------
      backgroundImage: {
        'hero-gradient':    'linear-gradient(135deg, #1E2A5E 0%, #111842 50%, #0B1030 100%)',
        'card-gradient':    'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(30,42,94,0.04) 100%)',
        'cta-gradient':     'linear-gradient(135deg, #BC002D 0%, #8A0022 100%)',
        'gold-gradient':    'linear-gradient(135deg, #D4A017 0%, #B8860B 100%)',
        'japan-pattern':    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23BC002D' fill-opacity='0.04'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'noise':            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },

      // -------------------------------------------------------
      // GRID & LAYOUT
      // -------------------------------------------------------
      maxWidth: {
        'screen-2xl': '1440px',
        'content':    '1200px',
        'prose-lg':   '75ch',
      },
      screens: {
        'xs':   '390px',
        'sm':   '640px',
        'md':   '768px',
        'lg':   '1024px',
        'xl':   '1280px',
        '2xl':  '1440px',
        '3xl':  '1920px',
      },
      zIndex: {
        '60':  '60',
        '70':  '70',
        '80':  '80',
        '90':  '90',
        '100': '100',
      },
    },
  },
  plugins: [
    // Tailwind forms plugin recommended - install with: npm i @tailwindcss/forms
    // require('@tailwindcss/forms'),
    // Tailwind typography - install with: npm i @tailwindcss/typography
    // require('@tailwindcss/typography'),
  ],
};

export default config;