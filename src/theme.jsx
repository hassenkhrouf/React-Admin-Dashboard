export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light" ? {} : {}),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 999,
          transition: "transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
          boxShadow: "none",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow:
              mode === "dark"
                ? "0 8px 18px rgba(0,0,0,0.7)"
                : "0 8px 18px rgba(15,23,42,0.22)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          transition: "box-shadow 0.2s ease, background-color 0.2s ease",
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "background-color 0.2s ease, transform 0.2s ease",
          "&:hover": {
            transform: "translateY(-1px)",
          },
        },
      },
    },
  },
});
