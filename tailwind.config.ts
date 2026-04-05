import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#F3EDFD",
          100: "#E3D3FA",
          200: "#C9A8F6",
          300: "#AD7DF0",
          400: "#9059E9",
          500: "#4F1EC8",
          600: "#3D17A0",
          700: "#2C1178",
          800: "#1C0B52",
          900: "#0E062B",
        },
        accent: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
          800: "#92400E",
          900: "#78350F",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #3D17A0 0%, #9059E9 100%)",
        "gradient-accent": "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
        "gradient-hero": "linear-gradient(135deg, #0E062B 0%, #2C1178 50%, #4F1EC8 100%)",
        "gradient-cta": "linear-gradient(135deg, #4F1EC8 0%, #F59E0B 100%)",
        "gradient-card": "linear-gradient(135deg, #F3EDFD 0%, #FFFBEB 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
