/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d12",
        slate: "#1f2937",
        mist: "#f5f7fb",
        primary: "#d1001f",
        primaryDark: "#a40018",
        blue: "#1e3a8a",
        muted: "#6b7280"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "ui-sans-serif", "system-ui"],
        body: ["'Manrope'", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 10px 40px rgba(15, 23, 42, 0.08)",
        glow: "0 0 30px rgba(209, 0, 31, 0.25)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(1200px 500px at 20% 0%, rgba(30,58,138,0.18), transparent)"
      }
    }
  },
  plugins: []
};
