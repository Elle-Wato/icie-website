/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ICIE Theme Colors
        'icie-green': '#2D5A27',      // Deep green for community/resilience
        'icie-light-green': '#4CAF50', // Lighter green for accents
        'icie-blue': '#4A90E2',       // Blue for water/health
        'icie-light-blue': '#81C784', // Soft blue-green for harmony
        'icie-warm': '#FF9800',       // Warm orange for education/welfare
        'icie-neutral': '#F5F5F5',     // Light neutral for backgrounds
        'icie-dark': '#1B3A2E',       // Dark green for text/headers
        'icie-accent': '#FFC107',     // Yellow accent for highlights
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Modern, readable font (add via Google Fonts)
      },
    },
  },
  plugins: [],
};