import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'IBM Plex Sans', sans-serif",
    mono: "'IBM Plex Mono', monospace",
  },
  colors: {
    brand: {
      50: "#edf6f4",
      100: "#d3e8e4",
      200: "#afd2cc",
      300: "#82b7ae",
      400: "#55998e",
      500: "#337d72",
      600: "#24665d",
      700: "#1c514b",
      800: "#173e3b",
      900: "#122e30",
    },
    accent: {
      100: "#fff4d8",
      200: "#f9df9e",
      300: "#efc66c",
      400: "#dfa942",
      500: "#c98b27",
      600: "#a96d1e",
      700: "#83531b",
      800: "#67431d",
      900: "#503719",
    },
    surface: {
      50: "#fbfcfb",
      100: "#f1f5f4",
      200: "#e4ecea",
      700: "#24434a",
      800: "#1b363e",
      900: "#142c34",
    },
    slate: {
      100: "#e4ecea",
      200: "#c6d3d1",
      300: "#91a2a3",
      400: "#667a7c",
      500: "#4a6064",
      700: "#29434a",
      800: "#203a42",
      900: "#172f37",
    },
  },
  semanticTokens: {
    colors: {
      "app.bg": { default: "#eaf0ef", _dark: "#12252b" },
      "app.surface": { default: "#fbfcfb", _dark: "#1b3036" },
      "app.elevated": { default: "#f1f5f4", _dark: "#244047" },
      "app.border": { default: "#cbd8d6", _dark: "#345057" },
      "app.text": { default: "#18323a", _dark: "#edf3f1" },
      "app.muted": { default: "#566b6e", _dark: "#a4b7b7" },
      "app.rail": { default: "#17343c", _dark: "#10272d" },
      "app.railSurface": { default: "#254850", _dark: "#203b42" },
    },
  },
  styles: {
    global: {
      ":root": {
        "--app-bg": "#eaf0ef",
        "--app-bg-light": "#eaf0ef",
        "--app-surface": "#fbfcfb",
        "--app-surface-light": "#fbfcfb",
        "--app-border": "#cbd8d6",
        "--app-border-light": "#cbd8d6",
        "--app-panel-shadow": "0 1px 3px rgba(24, 50, 58, 0.06)",
        "--app-panel-glow": "0 0 0 1px rgba(36, 102, 93, 0.14)",
      },
      "html, body, #root": { minHeight: "100%" },
      body: { bg: "app.bg", color: "app.text" },
      "*::selection": { background: "#f1d28f", color: "#18323a" },
    },
  },
  components: {
    Button: {
      baseStyle: {
        rounded: "8px",
        fontWeight: "600",
        letterSpacing: "0",
        _focusVisible: {
          boxShadow: "0 0 0 3px rgba(201, 139, 39, 0.45)",
        },
      },
      variants: {
        solid: {
          bg: "brand.600",
          color: "white",
          _hover: { bg: "brand.700" },
          _active: { bg: "brand.800" },
        },
        outline: {
          borderColor: "app.border",
          color: "app.text",
          _hover: { bg: "app.elevated", borderColor: "brand.400" },
        },
        ghost: {
          color: "app.muted",
          _hover: { bg: "app.elevated", color: "app.text" },
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          rounded: "8px",
          bg: "app.surface",
          borderColor: "app.border",
          _focusVisible: {
            borderColor: "brand.600",
            boxShadow: "0 0 0 1px #24665d",
          },
        },
      },
    },
    Textarea: {
      baseStyle: {
        rounded: "8px",
        bg: "app.surface",
        borderColor: "app.border",
        _focusVisible: {
          borderColor: "brand.600",
          boxShadow: "0 0 0 1px #24665d",
        },
      },
    },
    Select: {
      baseStyle: {
        field: {
          rounded: "8px",
          bg: "app.surface",
          borderColor: "app.border",
          _focusVisible: {
            borderColor: "brand.600",
            boxShadow: "0 0 0 1px #24665d",
          },
        },
      },
    },
    Badge: {
      baseStyle: {
        rounded: "6px",
        textTransform: "none",
        letterSpacing: "0",
        fontWeight: "600",
      },
    },
  },
});

export default theme;
