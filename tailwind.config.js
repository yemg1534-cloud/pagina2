// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // CRUCIAL: Escanea todos los archivos de React/TypeScript/HTML en la carpeta src/
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}


