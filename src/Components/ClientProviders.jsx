'use client';

import { useEffect, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";
import Box from "@mui/material/Box";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";

import { ModeContext } from "../Contexts/ModeContext";
import { CheckToken } from "../Contexts/CheckToken";
import { LocationContext } from "../Contexts/LocationContect";
import i18n from "../i18n";
import ScrollRouter from "./ScrollRouter";
import ScrollTop from "./ScrollTop";
import API_URL from "../lib/api";

export default function ClientProviders({ children }) {
  const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
  const [lang, setLang] = useState("en");
  const [mounted, setMounted] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState(null);
  const [location, setLocation] = useState({});
  const [mode, setMode] = useState("light");

  useEffect(() => {
    setMounted(true);
    setLang(i18n.language || "en");
    const savedMode = localStorage.getItem("mode");
    if (savedMode) {
      setMode(savedMode);
    } else if (prefersDarkMode) {
      setMode("dark");
    }

    AOS.init({
      duration: 1000,
      once: true,
    });
  }, [prefersDarkMode]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("mode", mode);
  }, [mode, mounted]);

  useEffect(() => {
    if (!mounted) return;

    const checkTokenValidity = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setIsTokenValid(false);
        return;
      }

      try {
        const response = await axios.post(
          `${API_URL}/eventy/users/check-token`,
          { token }
        );

        if (response.data.valid && !response.data.expired) {
          setIsTokenValid(true);
        } else {
          setIsTokenValid(false);
          localStorage.removeItem("token");
        }
      } catch (error) {
        setIsTokenValid(false);
        localStorage.removeItem("token");
      }
    };

    checkTokenValidity();

    window.addEventListener("auth-change", checkTokenValidity);
    window.addEventListener("storage", checkTokenValidity);

    return () => {
      window.removeEventListener("auth-change", checkTokenValidity);
      window.removeEventListener("storage", checkTokenValidity);
    };
  }, [mounted]);

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        light: "#4d87ecff",
        main: "#0e367cff",
        dark: "#092452ff",
        contrastText: "#fff",
      },
      secondary: {
        light: "#e8589dff",
        main: "#A00651",
        dark: "#5a082fff",
        contrastText: "#000",
      },
      error: {
        main: "#A00651",
      },
      success: {
        main: "#0E377C",
      },
    },
    direction: lang === "ar" ? "rtl" : "ltr",
    typography: {
      fontFamily: lang === "ar" ? "IBM" : "Inter",
    },
  });

  return (
    <CheckToken.Provider value={isTokenValid}>
      <ModeContext.Provider value={{ mode, setMode }}>
        <ThemeProvider theme={theme}>
          <LocationContext.Provider value={{ location, setLocation }}>
            <CssBaseline />
            <ScrollRouter />
            <Box id="back-to-top-anchor" />
            {children}
            <ScrollTop />
          </LocationContext.Provider>
        </ThemeProvider>
      </ModeContext.Provider>
    </CheckToken.Provider>
  );
}
