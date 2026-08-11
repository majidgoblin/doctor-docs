import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0077b6",
        secondary: "#07446d",
        dark: "#717d96",
      },
    },
  },
  plugins: [],
};

export default config;
