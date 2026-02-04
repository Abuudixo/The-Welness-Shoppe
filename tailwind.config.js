/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#003366", // Deep Navy Blue (Medical/Trust)
        secondary: "#0056b3", // Medium Blue
        accent: "#E0F7FA", // Light Cyan (Backgrounds/Accents)
        highlight: "#007BFF", // Bright Blue for CTAs
        paper: "#FFFFFF", // Clean White
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '3rem', // For extra smooth curves
      },
      container: {
        center: true,
        padding: "1rem",
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1400px",
        }
      }
    },
  },
  plugins: [],
}
