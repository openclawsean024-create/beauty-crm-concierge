import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF6F0',
          100: '#F5EFE6',
          200: '#EFE7DA',
          300: '#E5D9C5',
        },
        gold: {
          300: '#E5CFA5',
          400: '#D4B98A',
          500: '#C9A875',
          600: '#B8956A',
          700: '#9A7A52',
        },
        ink: {
          900: '#3E2E1F',
          700: '#5C4836',
          500: '#8A7458',
          300: '#A8A095',
        },
        accent: {
          rose: '#E8C5B5',
          sage: '#B8C5A8',
        }
      },
      fontFamily: {
        serif: ['var(--font-noto-serif-tc)', 'Georgia', 'serif'],
        sans: ['var(--font-noto-sans-tc)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 24px rgba(62, 46, 31, 0.06)',
        'card': '0 2px 12px rgba(62, 46, 31, 0.04)',
        'lift': '0 8px 32px rgba(62, 46, 31, 0.08)',
      },
      borderRadius: {
        'card': '18px',
        'pill': '999px',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
