/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#6C83E8',
        'sky-blue': '#3FA9D6',
        'teal': '#0FA9B8',
        'purple': '#9270F3',
        'mint': '#27C5A7',
        'brand-bg': '#FFFFFF',
        'brand-section': '#F5F7FB',
        'slate-900': '#0F172A',
        'slate-700': '#334155',
        'slate-500': '#64748B',
      },
      borderRadius: {
        'xxl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(108, 131, 232, 0.15)',
        'premium-hover': '0 20px 40px -15px rgba(108, 131, 232, 0.25)',
        'glow-blue': '0 0 20px rgba(108, 131, 232, 0.35)',
        'glow-teal': '0 0 20px rgba(15, 169, 184, 0.35)',
        'glow-purple': '0 0 20px rgba(146, 112, 243, 0.35)',
        'glass': '0 8px 32px 0 rgba(108, 131, 232, 0.08)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
      },
    },
  },
  plugins: [],
}
