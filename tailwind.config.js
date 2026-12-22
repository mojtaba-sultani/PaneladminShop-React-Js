/** @type {import('tailwindcss').Config} */
export default {
  darkMode:"class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary:'var(--colorPrimary)',
        "primary-hover":'var(--colorPrimaryHover)',
        colorText:'var(--colorText)',
        bgBody:'var(--bgBody)',
        bgBox:'var(--bgBox)',
        colorBorder:'var(--colorBorder)',
      }
    },
  },
  plugins: [],
}

