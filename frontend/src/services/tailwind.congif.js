/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1976D2',
        secondary: '#424242',
        success: '#4CAF50',
        warning: '#FF9800',
        danger: '#F44336',
      },
    },
  },
  plugins: [],
}