/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        yekan: [`var(--font-yekan)`],
      },
      colors: {
        primary: "#505faa",
        secondary: "#444d89",
        dark: "#7f7f7f",
      },
      screens: {
        sm: "600px",
        md: "998px",
        lg: "1350px",
      },
    },
  },
  plugins: [],
};
