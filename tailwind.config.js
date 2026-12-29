/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      colors: {
        cream: '#FFF8F1',
        lavender: '#F6F2F8',
        lavenderAccent: '#E9DCFF',
        midnight: '#10101B',
        midnightSoft: '#171426',
        orangeAccent: '#FF8A3D',
        orangeSoft: '#FFAD66',
        purpleAccent: '#8B45F7',
        purpleSoft: '#A855F7',
        mutedText: '#777184',
      },
      boxShadow: {
        'glow-purple': '0 0 30px rgba(139, 69, 247, 0.35)',
        'glow-orange': '0 0 30px rgba(255, 138, 61, 0.35)',
        'card-light': '0 12px 35px -10px rgba(23, 20, 38, 0.08)',
        'card-dark': '0 20px 45px -15px rgba(0, 0, 0, 0.6)',
      },
    },
  },
  plugins: [],
};
