import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#155f4b",
            dark: "#104737",
            light: "#e4f1eb",
            contrastText: "#ffffff",
        },
        secondary: {
            main: "#e1a943",
            dark: "#bd8122",
            light: "#fff3d8",
            contrastText: "#24281f",
        },
        success: {
            main: "#2d805c",
            light: "#e4f3e9",
        },
        background: {
            default: "#f6f7f2",
            paper: "#ffffff",
        },
        text: {
            primary: "#1c2924",
            secondary: "#63716b",
        },
        divider: "#e5e9e3",
    },
    shape: {
        borderRadius: 4,
    },
    typography: {
        fontFamily: '"Manrope Variable", "Manrope", sans-serif',
        h1: {
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "0",
        },
        h2: {
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "0",
        },
        h3: {
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: "0",
        },
        button: {
            fontWeight: 700,
            letterSpacing: "0",
            textTransform: "none",
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    minHeight: 44,
                    borderRadius: 3,
                    padding: "10px 18px",
                    boxShadow: "none",
                },
                contained: {
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    borderRadius: 4,
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 3,
                    fontWeight: 700,
                },
            },
        },
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: "#f6f7f2",
                },
                "a:focus-visible": {
                    outline: "3px solid #e1a943",
                    outlineOffset: 3,
                },
            },
        },
    },
});