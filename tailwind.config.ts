import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f7",
          100: "#d4dde9",
          200: "#a9bbd3",
          300: "#7590b3",
          400: "#46658f",
          500: "#1e3f69",
          600: "#0b2545",
          700: "#09203d",
          800: "#071a32",
          900: "#061528",
        },
        brand: {
          50: "#fef3ec",
          100: "#fde1cf",
          200: "#fbc19f",
          300: "#f89d6a",
          400: "#f5843f",
          500: "#f26b21",
          600: "#d95815",
          700: "#b44612",
          800: "#8f3814",
          900: "#742f13",
        },
        sand: {
          50: "#f8f4ec",
          100: "#f1eadb",
          200: "#e8dcc4",
          300: "#d9c7a2",
        },
        mist: "#e6e8eb",
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.07), 0 1px 2px -1px rgb(0 0 0 / 0.07)",
        elevated:
          "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
        modal:
          "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.06)",
      },
      animation: {
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
