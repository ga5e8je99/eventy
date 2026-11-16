'use client';

import { useState, useEffect, useRef, useContext } from "react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import FestivalRoundedIcon from "@mui/icons-material/FestivalRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import ConfirmationNumberRoundedIcon from "@mui/icons-material/ConfirmationNumberRounded";
import CelebrationRoundedIcon from "@mui/icons-material/CelebrationRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import LocalActivityRoundedIcon from "@mui/icons-material/LocalActivityRounded";
import MoodRoundedIcon from "@mui/icons-material/MoodRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import TheaterComedyRoundedIcon from "@mui/icons-material/TheaterComedyRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";

import Wave from "../Components/Wave";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import { ModeContext } from "../Contexts/ModeContext";
import { useNavigate } from "../lib/router-compat";

import DescriptionImage from "../assets/Image/Onboarding/description.png";
import Image1 from "../assets/Image/Onboarding/image1.png";
import Image2 from "../assets/Image/Onboarding/image2.png";
import Image3 from "../assets/Image/Onboarding/image3.png";

export default function Onboarding() {
  const { t, i18n } = useTranslation("onboarding");
  const isArabic = i18n.language === "ar";
  const direction = isArabic ? "rtl" : "ltr";
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const mode = useContext(ModeContext).mode;
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!containerRef.current) return;
    const boxes = containerRef.current.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, index * 300);
          }
        });
      },
      { threshold: 0.4 }
    );

    boxes.forEach((box) => observer.observe(box));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Section 1: Stats Data
  const stats = [
    {
      value: t("statsTickets"),
      label: t("statsTicketsLabel"),
      icon: <ConfirmationNumberRoundedIcon sx={{ fontSize: 32 }} />,
      color: "#0e367c",
    },
    {
      value: t("statsEvents"),
      label: t("statsEventsLabel"),
      icon: <CelebrationRoundedIcon sx={{ fontSize: 32 }} />,
      color: "#a00651",
    },
    {
      value: t("statsOrganizers"),
      label: t("statsOrganizersLabel"),
      icon: <VerifiedUserRoundedIcon sx={{ fontSize: 32 }} />,
      color: "#0e367c",
    },
    {
      value: t("statsSatisfaction"),
      label: t("statsSatisfactionLabel"),
      icon: <StarRoundedIcon sx={{ fontSize: 32 }} />,
      color: "#f59e0b",
    },
  ];

  // Upgraded Features (Modern Icons - Zero Emojis)
  const features = [
    {
      title: t("feature1Title"),
      description: t("feature1Desc"),
      icon: <ExploreRoundedIcon sx={{ fontSize: 34, color: "#0e367c" }} />,
      bg: "rgba(14, 54, 124, 0.08)",
      color: "#0e367c",
    },
    {
      title: t("feature2Title"),
      description: t("feature2Desc"),
      icon: <FestivalRoundedIcon sx={{ fontSize: 34, color: "#a00651" }} />,
      bg: "rgba(160, 6, 81, 0.08)",
      color: "#a00651",
    },
    {
      title: t("feature3Title"),
      description: t("feature3Desc"),
      icon: <CalendarMonthRoundedIcon sx={{ fontSize: 34, color: "#0e367c" }} />,
      bg: "rgba(14, 54, 124, 0.08)",
      color: "#0e367c",
    },
    {
      title: t("feature4Title"),
      description: t("feature4Desc"),
      icon: <GroupsRoundedIcon sx={{ fontSize: 34, color: "#a00651" }} />,
      bg: "rgba(160, 6, 81, 0.08)",
      color: "#a00651",
    },
  ];

  // Section 2: How It Works Steps
  const steps = [
    {
      number: "01",
      title: t("step1Title"),
      description: t("step1Desc"),
      icon: <SearchRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#0e367c",
    },
    {
      number: "02",
      title: t("step2Title"),
      description: t("step2Desc"),
      icon: <LocalActivityRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#a00651",
    },
    {
      number: "03",
      title: t("step3Title"),
      description: t("step3Desc"),
      icon: <MoodRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#0e367c",
    },
  ];

  // Section 3: Categories
  const categories = [
    {
      title: t("catBusiness"),
      icon: <BusinessCenterRoundedIcon sx={{ fontSize: 36, color: "#0e367c" }} />,
      count: "320+ Events",
    },
    {
      title: t("catEducation"),
      icon: <SchoolRoundedIcon sx={{ fontSize: 36, color: "#a00651" }} />,
      count: "210+ Events",
    },
    {
      title: t("catEntertainment"),
      icon: <TheaterComedyRoundedIcon sx={{ fontSize: 36, color: "#0e367c" }} />,
      count: "450+ Events",
    },
    {
      title: t("catSports"),
      icon: <FitnessCenterRoundedIcon sx={{ fontSize: 36, color: "#a00651" }} />,
      count: "180+ Events",
    },
  ];

  return (
    <>
      <NavBar />

      {/* Hero Section */}
      <Box
        id="back-to-top-anchor"
        sx={{
          background: `linear-gradient(${
            theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
          }, ${
            theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
          }), url(${DescriptionImage?.src || DescriptionImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: scrolled ? "fixed" : "initial",
          minHeight: "100vh",
          direction: direction,
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          position: "relative",
          transition: "background-attachment 0.3s ease",
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 3, md: 5 }, py: 8 }}>
          <Box data-aos="fade-up" sx={{ maxWidth: "800px", mb: 6 }}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
                fontWeight: 800,
                lineHeight: 1.2,
                mb: 3,
              }}
            >
              {t("description")}
            </Typography>

            <Typography
              variant="h5"
              sx={{
                opacity: 0.9,
                mb: 5,
                fontWeight: 400,
                fontSize: { xs: "1.1rem", md: "1.4rem" },
              }}
            >
              {t("subDescription")}
            </Typography>
          </Box>

          <Box data-aos="fade-up" data-aos-delay="200">
            <Button
              variant="contained"
              size="large"
              color="secondary"
              onClick={() => navigate("/login")}
              endIcon={
                i18n.language === "en" ? (
                  <ArrowForwardIcon />
                ) : (
                  <ArrowBackIcon sx={{ mr: 2 }} />
                )
              }
              sx={{
                fontSize: "1rem",
                py: 1.2,
                px: 3.5,
                borderRadius: 5,
                fontWeight: 600,
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)",
                "&:hover": {
                  transform: "translateY(-3px)",
                  boxShadow: "0 12px 25px rgba(0, 0, 0, 0.3)",
                },
                transition: "all 0.3s ease",
                color: "white",
              }}
            >
              {t("started")}
            </Button>
          </Box>
        </Container>

        {/* Scroll indicator */}
        <Box
          sx={{
            position: "absolute",
            bottom: isMobile ? 150 : 130,
            left: "50%",
            transform: "translateX(-50%)",
            animation: "bounce 2s infinite",
          }}
        >
          <IconButton
            sx={{
              color: "white",
              border: "2px solid rgba(255, 255, 255, 0.3)",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.1)" },
            }}
            onClick={() => {
              document
                .getElementById("features-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <KeyboardArrowDownIcon sx={{ fontSize: "2rem" }} />
          </IconButton>
        </Box>

        <Box
          width="100vw"
          sx={{ position: "absolute", bottom: { xs: -8, lg: -30 } }}
        >
          <Wave />
        </Box>

        <style>
          {`
            @keyframes bounce {
              0%, 20%, 50%, 80%, 100% {transform: translateY(0) translateX(-50%);}
              40% {transform: translateY(-20px) translateX(-50%);}
              60% {transform: translateY(-10px) translateX(-50%);}
            }
          `}
        </style>
      </Box>

      {/* NEW SECTION 1: STATS & IMPACT */}
      <Box
        sx={{
          py: { xs: 5, md: 7 },
          bgcolor: isDark ? "background.default" : "#f4f6fa",
          direction: direction,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {stats.map((item, index) => (
              <Grid item xs={6} md={3} key={`stat-${index}`}>
                <Paper
                  elevation={0}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    textAlign: "center",
                    borderRadius: "20px",
                    bgcolor: isDark ? "background.paper" : "#ffffff",
                    border: `1px solid ${
                      isDark ? "rgba(255,255,255,0.08)" : "rgba(14, 54, 124, 0.08)"
                    }`,
                    boxShadow: isDark
                      ? "0 8px 24px rgba(0,0,0,0.3)"
                      : "0 8px 24px rgba(14, 54, 124, 0.06)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      boxShadow: isDark
                        ? "0 14px 30px rgba(0,0,0,0.5)"
                        : "0 14px 30px rgba(14, 54, 124, 0.12)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "15px",
                      mx: "auto",
                      mb: 1.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: isDark ? "rgba(255,255,255,0.06)" : `${item.color}14`,
                      color: item.color,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: isDark ? "#ffffff" : "#0e367c",
                      mb: 0.5,
                      fontSize: { xs: "1.6rem", md: "2rem" },
                    }}
                  >
                    {item.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={600}>
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* About Us Section */}
      <Box mt={12} sx={{ display: "flex", justifyContent: "center", direction }}>
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "start",
            flexDirection: isMobile
              ? "column"
              : i18n.language === "en"
              ? "row-reverse"
              : "row",
            columnGap: isMobile ? 0 : 30,
            rowGap: !isMobile ? 0 : 20,
          }}
        >
          {/* Images */}
          <Box
            ref={containerRef}
            sx={{
              position: "relative",
              width: isMobile ? "100%" : 360,
              display: "grid",
              justifyContent: "center",
            }}
          >
            {[Image1, Image2, Image3].map((img, i) => (
              <Box
                key={`carousel-image-${i}`}
                className="fade-in"
                sx={{
                  background: `linear-gradient(${
                    theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
                  }, ${
                    theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
                  }), url(${img?.src || img})`,
                  width: 260,
                  height: 180,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: `4px solid ${mode === "dark" ? "#121212" : "white"}`,
                  borderRadius: 3,
                  position: "absolute",
                  top: [0, 150, 260][i],
                  left: isMobile ? "50%" : [0, 50, 20][i],
                  transform: isMobile
                    ? `translateX(-50%) rotate(${
                        [8, -10, 10][i]
                      }deg) !important `
                    : `rotate(${[8, -10, 10][i]}deg) !important`,
                  boxShadow: 3,
                }}
              />
            ))}
            <style>{`
              .fade-in {
                opacity: 0;
                transform: translateY(50px) rotate(var(--rotate));
                transition: opacity 1s ease, transform 1s ease;
              }

              .fade-in.visible {
                opacity: 1;
                transform: translateY(0) rotate(var(--rotate));
              }
            `}</style>
          </Box>

          {/* Description */}
          <Box
            textAlign={isMobile ? "center" : "left"}
            sx={{ width: isMobile ? "100%" : "50%" }}
          >
            <Typography variant="h2" gutterBottom sx={{ fontWeight: 600 }}>
              {t("aboutTitle")}
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontWeight: 600, color: "rgb(167, 167, 167)" }}
            >
              {t("aboutSubtitle")}
            </Typography>
            <Box sx={{ mt: 3 }}>
              <Typography
                component="p"
                sx={{ color: "rgb(167, 167, 167)", fontWeight: 600 }}
              >
                {t("aboutDesc1")}
              </Typography>
            </Box>
            <Box sx={{ mt: 3 }}>
              <Typography
                component="p"
                sx={{ color: "rgb(167, 167, 167)", fontWeight: 600 }}
              >
                {t("aboutDesc2")}
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Features Section (UPGRADED: MODERN ICONS, NO EMOJIS, POLISHED CARDS) */}
      <Box
        id="features-section"
        sx={{
          py: { xs: 10, md: 14 },
          backgroundColor: "background.default",
          direction: direction,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
            <Chip
              label={isArabic ? "مميزات إيفنتي" : "Why Eventy"}
              sx={{
                bgcolor: isDark ? "rgba(14, 54, 124, 0.3)" : "rgba(14, 54, 124, 0.08)",
                color: isDark ? "#8cb4ff" : "#0e367c",
                fontWeight: 700,
                fontSize: "0.85rem",
                mb: 2,
                px: 1,
              }}
            />
            <Typography
              variant="h2"
              align="center"
              sx={{
                mb: 2,
                fontWeight: 800,
                fontSize: { xs: "2.2rem", md: "2.8rem" },
                color: isDark ? "#ffffff" : "#0e367c",
              }}
            >
              {t("featuresTitle")}
            </Typography>
            <Typography
              variant="h6"
              align="center"
              color="text.secondary"
              sx={{
                maxWidth: "700px",
                mx: "auto",
                fontSize: { xs: "1.05rem", md: "1.2rem" },
                lineHeight: 1.6,
              }}
            >
              {t("featuresSubtitle")}
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr 1fr",
              },
              gap: 3.5,
            }}
          >
            {features.map((feature, index) => (
              <Box
                key={`feature-${index}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                sx={{
                  textAlign: "center",
                  p: { xs: 3.5, md: 4 },
                  borderRadius: "22px",
                  backgroundColor: "background.paper",
                  border: `1px solid ${
                    isDark
                      ? "rgba(255, 255, 255, 0.08)"
                      : "rgba(14, 54, 124, 0.08)"
                  }`,
                  boxShadow: isDark
                    ? "0 10px 28px rgba(0, 0, 0, 0.3)"
                    : "0 10px 28px rgba(14, 54, 124, 0.05)",
                  transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    borderColor: feature.color,
                    boxShadow: isDark
                      ? "0 18px 36px rgba(0, 0, 0, 0.5)"
                      : "0 18px 36px rgba(14, 54, 124, 0.12)",
                    "& .feature-icon-box": {
                      transform: "scale(1.1) rotate(4deg)",
                    },
                  },
                }}
              >
                <Box
                  className="feature-icon-box"
                  sx={{
                    width: 66,
                    height: 66,
                    borderRadius: "20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: isDark ? "rgba(255,255,255,0.06)" : feature.bg,
                    mb: 3,
                    transition: "transform 0.3s ease",
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 1.5,
                    fontWeight: 700,
                    fontSize: "1.25rem",
                    color: isDark ? "#ffffff" : "#111827",
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.7, fontSize: "0.95rem" }}
                >
                  {feature.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* NEW SECTION 2: HOW IT WORKS (3 SIMPLE STEPS) */}
      <Box
        sx={{
          py: { xs: 9, md: 13 },
          bgcolor: isDark ? "#081430" : "#f8fafc",
          direction: direction,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
            <Chip
              label={isArabic ? "رحلة الفعالية" : "Simple Process"}
              sx={{
                bgcolor: isDark ? "rgba(160, 6, 81, 0.25)" : "rgba(160, 6, 81, 0.08)",
                color: isDark ? "#ff80aa" : "#a00651",
                fontWeight: 700,
                fontSize: "0.85rem",
                mb: 2,
                px: 1,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.8rem" },
                color: isDark ? "#ffffff" : "#0e367c",
                mb: 2,
              }}
            >
              {t("howItWorksTitle")}
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: "700px",
                mx: "auto",
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              {t("howItWorksSubtitle")}
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {steps.map((step, index) => (
              <Grid item xs={12} md={4} key={`step-${index}`}>
                <Paper
                  elevation={0}
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                  sx={{
                    p: 4.5,
                    height: "100%",
                    borderRadius: "24px",
                    bgcolor: isDark ? "background.paper" : "#ffffff",
                    border: `1px solid ${
                      isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"
                    }`,
                    boxShadow: isDark
                      ? "0 10px 30px rgba(0,0,0,0.3)"
                      : "0 10px 30px rgba(0,0,0,0.04)",
                    position: "relative",
                    overflow: "hidden",
                    textAlign: isArabic ? "right" : "left",
                    transition: "transform 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                    },
                  }}
                >
                  <Typography
                    sx={{
                      position: "absolute",
                      top: 15,
                      [isArabic ? "left" : "right"]: 20,
                      fontSize: "3.5rem",
                      fontWeight: 900,
                      opacity: isDark ? 0.08 : 0.06,
                      color: isDark ? "#ffffff" : "#0e367c",
                      userSelect: "none",
                      lineHeight: 1,
                    }}
                  >
                    {step.number}
                  </Typography>

                  <Box
                    sx={{
                      width: 54,
                      height: 54,
                      borderRadius: "16px",
                      bgcolor: step.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 3,
                      boxShadow: `0 8px 20px ${step.color}40`,
                    }}
                  >
                    {step.icon}
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.3rem",
                      mb: 1.5,
                      color: isDark ? "#ffffff" : "#111827",
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.7, fontSize: "0.95rem" }}
                  >
                    {step.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* NEW SECTION 3: CATEGORIES SHOWCASE */}
      <Box
        id="categories-section"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: isDark ? "background.default" : "#ffffff",
          direction: direction,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
            <Chip
              label={isArabic ? "اكتشف حسب المجال" : "Categories"}
              sx={{
                bgcolor: isDark ? "rgba(14, 54, 124, 0.3)" : "rgba(14, 54, 124, 0.08)",
                color: isDark ? "#8cb4ff" : "#0e367c",
                fontWeight: 700,
                fontSize: "0.85rem",
                mb: 2,
                px: 1,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "2.8rem" },
                color: isDark ? "#ffffff" : "#0e367c",
                mb: 2,
              }}
            >
              {t("categoriesTitle")}
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: "700px",
                mx: "auto",
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              {t("categoriesSubtitle")}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {categories.map((cat, index) => (
              <Grid item xs={12} sm={6} md={3} key={`cat-${index}`}>
                <Paper
                  elevation={0}
                  onClick={() => navigate("/login")}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  sx={{
                    p: 3.5,
                    borderRadius: "20px",
                    bgcolor: isDark ? "background.paper" : "#f8fafc",
                    border: `1px solid ${
                      isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"
                    }`,
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      borderColor: "#0e367c",
                      boxShadow: "0 15px 30px rgba(14, 54, 124, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: "20px",
                      mx: "auto",
                      mb: 2.5,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: isDark ? "rgba(255,255,255,0.06)" : "#ffffff",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
                    }}
                  >
                    {cat.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 0.5,
                      color: isDark ? "#ffffff" : "#111827",
                    }}
                  >
                    {cat.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    {cat.count}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          py: { xs: 10, md: 15 },
          background: `linear-gradient(${
            theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
          }, ${
            theme.palette.mode === "dark" ? "#4d87ec73" : "#0e367c73"
          }), url(${DescriptionImage?.src || DescriptionImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          color: "white",
          direction: direction,
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{
              mb: 3,
              fontWeight: 700,
              fontSize: { xs: "2.2rem", md: "2.8rem" },
            }}
          >
            {t("ctaTitle")}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 5,
              opacity: 0.9,
              fontSize: { xs: "1.1rem", md: "1.2rem" },
            }}
          >
            {t("ctaDescription")}
          </Typography>
          <Button
            variant="contained"
            size="large"
            color="secondary"
            onClick={() => navigate("/login")}
            endIcon={
              i18n.language === "en" ? (
                <ArrowForwardIcon />
              ) : (
                <ArrowBackIcon sx={{ mr: 2 }} />
              )
            }
            sx={{
              fontSize: "1rem",
              py: 1.5,
              px: 4,
              borderRadius: 5,
              fontWeight: "bold",
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow: "0 12px 25px rgba(0,0,0,0.4)",
              },
              transition: "all 0.3s ease",
              color: "white",
            }}
          >
            {t("startNow")}
          </Button>
        </Container>
      </Box>

      <Footer />
    </>
  );
}
