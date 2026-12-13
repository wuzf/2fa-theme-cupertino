const accents = {
  blue: {
    light: {
      accent: "#0066cc",
      accentHover: "#0055b3",
      accentText: "#ffffff",
      selected: "#e5f0ff",
    },
    dark: {
      accent: "#5ac8fa",
      accentHover: "#7dd6ff",
      accentText: "#001f33",
      selected: "#132c44",
    },
  },
  indigo: {
    light: {
      accent: "#4f46e5",
      accentHover: "#4338ca",
      accentText: "#ffffff",
      selected: "#eef2ff",
    },
    dark: {
      accent: "#9da3ff",
      accentHover: "#b8bdff",
      accentText: "#14163a",
      selected: "#23264d",
    },
  },
  teal: {
    light: {
      accent: "#0e7490",
      accentHover: "#0c6078",
      accentText: "#ffffff",
      selected: "#e0f7fa",
    },
    dark: {
      accent: "#5eead4",
      accentHover: "#88f2e1",
      accentText: "#072a26",
      selected: "#133835",
    },
  },
};

/** Colours, corners and fonts for the host's own dialogs, menus and toasts,
    and (through scripts/publicAppearance.js) for the sign-in and public OTP
    pages. Mirrors the --cup-* variables in src/styles/tokens.css. */
export function hostAppearance(settings = {}, dark = false) {
  const palette = accents[settings?.accent] || accents.blue;
  const tone = dark ? palette.dark : palette.light;
  return {
    surface: dark ? "#1c1c1e" : "#ffffff",
    subtle: dark ? "#000000" : "#f5f5f7",
    hover: dark ? "#2c2c2e" : "#ebebf0",
    text: dark ? "#f5f5f7" : "#1d1d1f",
    muted: dark ? "#98989d" : "#6e6e73",
    line: dark ? "#38383a" : "#e5e5ea",
    stroke: dark ? "#48484a" : "#c7c7cc",
    ...tone,
    danger: dark ? "#ff6961" : "#c42f26",
    dangerBackground: dark ? "#3b1817" : "#ffeceb",
    dangerFill: dark ? "#ff6961" : "#c42f26",
    dangerFillHover: dark ? "#ff8a84" : "#a82820",
    dangerText: dark ? "#2c0605" : "#ffffff",
    warning: dark ? "#ffd60a" : "#8a5a00",
    warningBackground: dark ? "#382f08" : "#fff4d6",
    success: dark ? "#30d158" : "#18794e",
    successBackground: dark ? "#10331b" : "#e4f7ed",
    radius: 16,
    controlRadius: 10,
    borderWidth: 1,
    shadow: { x: 0, y: 4, blur: 20, spread: 0, color: "#00000012" },
    controlShadow: null,
    fontFamily: [
      "-apple-system",
      "BlinkMacSystemFont",
      "SF Pro Text",
      "Segoe UI",
      "PingFang SC",
      "Hiragino Sans GB",
      "Microsoft YaHei",
      "sans-serif",
    ],
  };
}
