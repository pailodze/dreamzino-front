// eslint-disable-next-line @typescript-eslint/no-require-imports
const { heroui } = require("@heroui/theme");

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./features/**/*.{js,ts,jsx,tsx}",
    "./shared/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./store/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/accordion/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/button/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/card/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/checkbox/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/drawer/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/form/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/input/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/input-otp/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/link/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/modal/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/popover/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/calendar/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/date-picker/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/date-input/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/progress/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/select/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/skeleton/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/switch/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/system/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/table/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/tabs/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/toast/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/tooltip/dist/**/*.{js,mjs}",
    "./node_modules/@heroui/theme/dist/**/*.{js,mjs}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0C0D12",
        card: {
          DEFAULT: "#151822",
          mid: "#1F2432",
          light: "#363D54",
        },
        text: {
          DEFAULT: "rgba(255, 255, 255, 1)",
          primary: "rgba(255, 255, 255, 0.87)",
          secondary: "rgba(255, 255, 255, 0.67)",
          muted: "rgba(255, 255, 255, 0.50)",
          disabled: "rgba(255, 255, 255, 0.36)",
        },
        secondary: {
          DEFAULT: "rgba(198, 208, 255, 0.70)",
          icon: "rgba(198, 208, 255, 0.50)",
          divider: "rgba(198, 208, 255, 0.30)",
          stroke: "rgba(198, 208, 255, 0.10)",
        },
        primary: {
          DEFAULT: "#4666FF",
          dark: "#293988",
        },
        error: "#FF173E",
        success: "#009F72",
      },
      fontFamily: {
        alexandria: ["var(--font-alexandria)", "sans-serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      prefix: "heroui",
    }),
  ],
};
