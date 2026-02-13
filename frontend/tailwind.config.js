/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F1EA",
        ink: "#0B1B2B",
        sand: "#E8DDCF",
        sage: "#8AA399",
        clay: "#C47A5A",
        drift: "#F2E9DF",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px rgba(11, 27, 43, 0.08)",
      },
      
    },
  },
  plugins: [],
};

