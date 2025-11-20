// theme.js
import { createTheme } from "@mui/material/styles";

const commonSettings = {
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          padding: "8px",
          borderRadius: 12,
          transition: "0.25s all ease-in-out",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          borderRadius: 8,
          padding: "6px 16px",
          transition: "0.25s all ease-in-out",
          borderWidth: "1.5px",
        },
        outlined: {
          "&:hover": {
            backgroundColor: (theme) => theme.palette.primary.main,
            color: "#fff",
            borderColor: (theme) => theme.palette.primary.main,
            transform: "translateY(-2px)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          },
        },
      },
    },
  },
};

// LIGHT THEME
export const lightTheme = createTheme({
  ...commonSettings,
  palette: {
    mode: "light",
    primary: { main: "#1a73e8" },
    secondary: { main: "#6c47ff" },
    background: { default: "#f6f7fb", paper: "#ffffff" },
  },
  components: {
    ...commonSettings.components,
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#eae7e7ff",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 15px rgba(125, 67, 67, 0.35)",
          },
        },
      },
    },
  },
});

// DARK THEME
export const darkTheme = createTheme({
  ...commonSettings,
  palette: {
    mode: "dark",
    primary: { main: "#4dabf7" },
    secondary: { main: "#b39bff" },
    background: { default: "#0f1117", paper: "#161a23" },
  },
  components: {
    ...commonSettings.components,
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#282f3cff",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 15px rgba(244, 237, 237, 0.25)",
          },
        },
      },
    },
  },
});
