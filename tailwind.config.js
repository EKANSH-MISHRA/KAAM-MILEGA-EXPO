/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#007BFF',
        secondary: '#00D9FF',
        accent: '#00FFA3',
        warning: '#FF6B00',
      },
    },
  },
  plugins: [],
}

