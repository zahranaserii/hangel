/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazirmatn", "sans-serif"], // Persian font
      },
      colors: {
        primary: {
          DEFAULT: "#ffd1e8", // pastel pink
          600: "#ff8fb3", // darker pink
        },
        bg: "#fffafa", // background
        card: "#ffffff", // card background
        text: "#2b2b2b", // text color
      },
    },
  },
  plugins: [],
};
