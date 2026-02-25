import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    borderWidth: {
      DEFAULT: "1px",
      0: "0",
      2: "2px",
      3: "3px",
    },
    borderRadius: {
      none: "0",
      DEFAULT: "24px",
      image: "24px",
      container: "24px",
      button: "50px",
      full: "9999px",
    },
    colors: {
      white: "#ffffff",
      black: "#000000",
      current: "currentColor",
      transparent: "transparent",
      // Project colors — update per project
      blue: "#3d6bff",
      blueDark: "#1545de",
      orange: "#fd4e04",
      beige: "#fef7ca",
      // Utility grays
      gray: {
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
      },
    },
    fontFamily: {
      sans: ["Inter", "Arial", "sans-serif"],
    },
    screens: {
      mobile: "640px",
      tablet: "780px",
      desktop: "1180px",
      sm: "640px",
      md: "780px",
      lg: "1024px",
      lgplus: "1180px",
      xl: "1680px",
      max: "1920px",
    },
    extend: {
      aspectRatio: {
        "16/6": "16 / 6",
        "9/16": "9 / 16",
        "16/9": "16 / 9",
        "10/16": "10 / 16",
        "16/10": "16 / 10",
        "8/5": "8 / 5",
        "4/3": "4 / 3",
        "3/4": "3 / 4",
        "3/2": "3 / 2",
        "2/1": "2 / 1",
      },
      spacing: {
        min: "5px",
        xs: "15px",
        sm: "30px",
        md: "50px",
        lg: "75px",
        xl: "100px",
        xxl: "120px",
        max: "160px",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
