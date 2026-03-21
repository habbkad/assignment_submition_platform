import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  fonts: {
    heading: "'Syne', sans-serif",
    body: "'DM Sans', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  colors: {
    brand: {
      50: "#e7efff",
      100: "#c3d6ff",
      200: "#9ab8ff",
      300: "#7099ff",
      400: "#467bfd",
      500: "#2563eb",
      600: "#1d4ed8",
      700: "#173ea9",
      800: "#112f7a",
      900: "#0a1f4d",
    },
    accent: {
      100: "#cffcf4",
      200: "#9af8ea",
      300: "#5cefdc",
      400: "#24dfc9",
      500: "#00c9b1",
      600: "#00a794",
      700: "#007a6e",
      800: "#04574f",
      900: "#063b36",
    },
    surface: {
      50: "#f8fbff",
      100: "#eef3fb",
      200: "#d7e0f1",
      700: "#1a2235",
      800: "#121828",
      900: "#0a0e1a",
    },
    slate: {
      100: "#dce4f2",
      200: "#b7c4db",
      300: "#8892a4",
      400: "#64748b",
      500: "#4a5568",
      700: "#253044",
      800: "#1b2433",
      900: "#111827",
    },
  },
  semanticTokens: {
    colors: {
      "app.bg": {
        default: "#f0f4ff",
        _dark: "#0a0e1a",
      },
      "app.surface": {
        default: "#ffffff",
        _dark: "#121828",
      },
      "app.elevated": {
        default: "#eef3fb",
        _dark: "#1a2235",
      },
      "app.border": {
        default: "#d4dcf0",
        _dark: "#1e2a3e",
      },
      "app.text": {
        default: "#0d1526",
        _dark: "#eef2ff",
      },
      "app.muted": {
        default: "#4a5978",
        _dark: "#8892a4",
      },
    },
  },
  styles: {
    global: {
      ":root": {
        "--app-bg":
          "radial-gradient(circle at top left, rgba(37,99,235,0.16), transparent 24%), radial-gradient(circle at top right, rgba(0,201,177,0.12), transparent 20%), linear-gradient(180deg, #0a0e1a 0%, #111827 100%)",
        "--app-bg-light":
          "radial-gradient(circle at top left, rgba(37,99,235,0.09), transparent 24%), radial-gradient(circle at top right, rgba(0,201,177,0.08), transparent 20%), linear-gradient(180deg, #f8fbff 0%, #edf3ff 100%)",
        "--app-surface": "rgba(18,24,40,0.88)",
        "--app-surface-light": "rgba(255,255,255,0.92)",
        "--app-border": "rgba(42,58,84,0.86)",
        "--app-border-light": "rgba(212,220,240,0.84)",
      },
      "html, body, #root": {
        minHeight: "100%",
      },
      body: {
        bg: "app.bg",
        color: "app.text",
      },
      "*::selection": {
        background: "rgba(0, 201, 177, 0.28)",
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        rounded: "14px",
        fontWeight: "700",
        letterSpacing: "-0.01em",
      },
      variants: {
        solid: {
          bg: "accent.500",
          color: "surface.900",
          _hover: {
            bg: "accent.400",
            transform: "translateY(-1px)",
            boxShadow: "0 0 24px rgba(0,201,177,0.18)",
          },
        },
        outline: {
          borderColor: "app.border",
          color: "app.text",
          _hover: {
            bg: "app.elevated",
          },
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          rounded: "14px",
          bg: "app.elevated",
          borderColor: "app.border",
          _focusVisible: {
            borderColor: "accent.500",
            boxShadow: "0 0 0 1px #00c9b1",
          },
        },
      },
    },
    Textarea: {
      baseStyle: {
        rounded: "14px",
        bg: "app.elevated",
        borderColor: "app.border",
        _focusVisible: {
          borderColor: "accent.500",
          boxShadow: "0 0 0 1px #00c9b1",
        },
      },
    },
    Select: {
      baseStyle: {
        field: {
          rounded: "14px",
          bg: "app.elevated",
          borderColor: "app.border",
          _focusVisible: {
            borderColor: "accent.500",
            boxShadow: "0 0 0 1px #00c9b1",
          },
        },
      },
    },
    Badge: {
      baseStyle: {
        rounded: "full",
        textTransform: "none",
        letterSpacing: "0.01em",
      },
    },
  },
});

export default theme;
