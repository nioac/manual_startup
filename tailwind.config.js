/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      // Aqui depois vamos ajustar paleta e tipografia inspiradas no site de referência
    },
  },
  plugins: [require('@tailwindcss/typography')],
}