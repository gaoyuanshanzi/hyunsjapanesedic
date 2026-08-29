/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        japan: {
          crimson: '#dc2626',
          vermilion: '#e11d48',
          sakura: '#fdf2f8',
          ink: '#0f172a',
          indigo: '#1e3a8a',
          accent: '#f59e0b',
        },
      },
      fontFamily: {
        japanese: ['"Noto Sans JP"', '"BIZ UDPGothic"', '"Hiragino Kaku Gothic ProN"', '"Meiryo"', 'sans-serif'],
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.7)' },
          '50%': { transform: 'scale(1.08)', boxShadow: '0 0 15px 4px rgba(245, 158, 11, 0.4)' },
        },
        bounceShort: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'pulse-glow': 'pulseGlow 1.2s infinite ease-in-out',
        'bounce-short': 'bounceShort 0.3s ease-out',
      },
    },
  },
  plugins: [],
}
