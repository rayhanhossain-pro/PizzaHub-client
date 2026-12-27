/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: { colors: { pizza: { red: "#D94332", orange: "#F18A35", cream: "#FFF8EF", ink: "#25211E" } }, boxShadow: { soft: "0 18px 50px rgba(53,35,22,.08)" } } },
  plugins: []
};