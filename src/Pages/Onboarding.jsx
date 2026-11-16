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
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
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
      value: t("statsTickets") || "+50,000",
      label: t("statsTicketsLabel") || (isArabic ? "تذكرة محجوزة" : "Tickets Booked"),
      icon: <ConfirmationNumberRoundedIcon sx={{ fontSize: { xs: 28, md: 32 } }} />,
      color: "#38bdf8",
      glowColor: "rgba(56, 189, 248, 0.45)",
    },
    {
      value: t("statsEvents") || "+1,200",
      label: t("statsEventsLabel") || (isArabic ? "فعالية تم تنظيمها" : "Events Hosted"),
      icon: <CelebrationRoundedIcon sx={{ fontSize: { xs: 28, md: 32 } }} />,
      color: "#f43f5e",
      glowColor: "rgba(244, 63, 94, 0.45)",
    },
    {
      value: t("statsOrganizers") || "+350",
      label: t("statsOrganizersLabel") || (isArabic ? "منظم معتمد" : "Verified Organizers"),
      icon: <VerifiedUserRoundedIcon sx={{ fontSize: { xs: 28, md: 32 } }} />,
      color: "#34d399",
      glowColor: "rgba(52, 211, 153, 0.45)",
    },
    {
      value: t("statsSatisfaction") || "99.4%",
      label: t("statsSatisfactionLabel") || (isArabic ? "نسبة رضا المستخدمين" : "Satisfaction Rate"),
      icon: <StarRoundedIcon sx={{ fontSize: { xs: 28, md: 32 } }} />,
      color: "#fbbf24",
      glowColor: "rgba(251, 191, 36, 0.45)",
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
      badge: isArabic ? "الخطوة 01" : "Step 01",
      title: isArabic ? "استكشف الفعاليات" : "Discover Events",
      description: isArabic
        ? "تصفح مئات الفعاليات المتنوعة في محيطك، وفلتر بالوقت والمجال للوصول لتجربتك المفضلة بسهولة."
        : "Browse hundreds of diverse events tailored to your interests and location with smart filters.",
      icon: <SearchRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#3b82f6",
      glowColor: "rgba(59, 130, 246, 0.4)",
      tags: isArabic ? ["فلاتر ذكية", "حسب موقعك"] : ["Smart Filters", "Location-based"],
    },
    {
      number: "02",
      badge: isArabic ? "الخطوة 02" : "Step 02",
      title: isArabic ? "احجز في ثوانٍ" : "Book in Seconds",
      description: isArabic
        ? "اختر فئة التذكرة وأتمم الدفع الآمن والمشفر لتستلم تذكرتك الرقمية مع كود QR فوري."
        : "Select your ticket tier, confirm with fast secure checkout, and receive instant QR access.",
      icon: <LocalActivityRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#ec4899",
      glowColor: "rgba(236, 72, 153, 0.4)",
      tags: isArabic ? ["دفع مشفر 100%", "تذكرة QR فورية"] : ["Secure Checkout", "Instant QR Pass"],
    },
    {
      number: "03",
      badge: isArabic ? "الخطوة 03" : "Step 03",
      title: isArabic ? "عش التجربة وشارك" : "Attend & Enjoy",
      description: isArabic
        ? "امسح تذكرتك عند بوابة الدخول بلمسة واحدة، شارك اللحظات المميزة واصنع ذكريات لا تُنسى."
        : "Scan your ticket seamlessly at the venue, connect with attendees, and create lasting memories.",
      icon: <MoodRoundedIcon sx={{ fontSize: 30, color: "#ffffff" }} />,
      color: "#8b5cf6",
      glowColor: "rgba(139, 92, 246, 0.4)",
      tags: isArabic ? ["دخول سريع", "مزامنة التقويم"] : ["Fast Check-in", "Calendar Sync"],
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

      {/* NEW SECTION 1: STATS & IMPACT (PREMIUM DUAL WAVES & GLASSMORPHISM) */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 12, md: 16 },
          background: isDark
            ? "linear-gradient(135deg, #07152b 0%, #15092a 50%, #061122 100%)"
            : "linear-gradient(135deg, #092c69 0%, #144391 50%, #830b4d 100%)",
          color: "#ffffff",
          direction: direction,
        }}
      >
        {/* Top Wave */}
        <Box
          width="100%"
          sx={{
            position: "absolute",
            top: { xs: -12, sm: -22, md: -28 },
            left: 0,
            right: 0,
            zIndex: 3,
            transform: "rotate(180deg)",
            pointerEvents: "none",
          }}
        >
          <Wave />
        </Box>

        {/* Ambient Glowing Orbs */}
        <Box
          sx={{
            position: "absolute",
            top: "15%",
            left: isArabic ? "auto" : "5%",
            right: isArabic ? "5%" : "auto",
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "15%",
            left: isArabic ? "5%" : "auto",
            right: isArabic ? "auto" : "5%",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(244, 63, 94, 0.18) 0%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          {/* Section Header */}
          <Box textAlign="center" mb={{ xs: 5, md: 7 }} data-aos="fade-up">
            <Chip
              icon={<AutoAwesomeRoundedIcon sx={{ fontSize: "1rem !important", color: "#ffffff !important" }} />}
              label={isArabic ? "أرقامنا تتحدث" : "Our Impact"}
              sx={{
                bgcolor: "rgba(255, 255, 255, 0.12)",
                backdropFilter: "blur(10px)",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "0.85rem",
                mb: 2,
                px: 1.5,
                border: "1px solid rgba(255, 255, 255, 0.2)",
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.9rem", sm: "2.3rem", md: "2.8rem" },
                color: "#ffffff",
                letterSpacing: "-0.5px",
                mb: 1.5,
              }}
            >
              {isArabic ? "أرقام قياسية وتجارب استثنائية" : "Proven Scale & Trusted Community"}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                maxWidth: "680px",
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.1rem" },
                color: "rgba(255, 255, 255, 0.8)",
                lineHeight: 1.7,
              }}
            >
              {isArabic
                ? "منصة متكاملة تجمع المنظمين والمشاركين لصناعة لحظات لا تُنسى في كل حدث"
                : "Empowering thousands of event creators and attendees to connect and celebrate together."}
            </Typography>
          </Box>

          {/* 4 Glassmorphism Stat Cards */}
          <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
            {stats.map((item, index) => (
              <Grid item xs={6} md={3} key={`stat-${index}`}>
                <Paper
                  elevation={0}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  sx={{
                    p: { xs: 2.5, sm: 3.5, md: 4 },
                    textAlign: "center",
                    borderRadius: "24px",
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.25)",
                    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                    position: "relative",
                    overflow: "hidden",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "3px",
                      background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                      opacity: 0.6,
                      transition: "opacity 0.3s ease",
                    },
                    "&:hover": {
                      transform: "translateY(-8px) scale(1.02)",
                      bgcolor: "rgba(255, 255, 255, 0.13)",
                      borderColor: "rgba(255, 255, 255, 0.35)",
                      boxShadow: `0 20px 45px rgba(0, 0, 0, 0.4), 0 0 25px ${item.glowColor}`,
                      "&::before": {
                        opacity: 1,
                      },
                      "& .stat-icon-wrapper": {
                        transform: "scale(1.12) rotate(6deg)",
                        boxShadow: `0 10px 25px ${item.glowColor}`,
                      },
                    },
                  }}
                >
                  <Box
                    className="stat-icon-wrapper"
                    sx={{
                      width: { xs: 52, md: 62 },
                      height: { xs: 52, md: 62 },
                      borderRadius: "18px",
                      mx: "auto",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "rgba(255, 255, 255, 0.12)",
                      border: `1px solid ${item.color}55`,
                      color: item.color,
                      transition: "all 0.35s ease",
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      color: "#ffffff",
                      mb: 0.8,
                      fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.6rem" },
                      letterSpacing: "-0.5px",
                      lineHeight: 1.1,
                      textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                    }}
                  >
                    {item.value}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      color: "rgba(255, 255, 255, 0.85)",
                      fontWeight: 700,
                      fontSize: { xs: "0.85rem", md: "1rem" },
                      letterSpacing: "0.2px",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Bottom Wave */}
        <Box
          width="100%"
          sx={{
            position: "absolute",
            bottom: { xs: -12, sm: -22, md: -28 },
            left: 0,
            right: 0,
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <Wave />
        </Box>
      </Box>

      {/* About Us Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, display: "flex", justifyContent: "center", direction }}>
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

      {/* NEW SECTION 2: HOW IT WORKS (3 SIMPLE STEPS - DUAL WAVES & JOURNEY CARDS) */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 13, md: 18 },
          background: isDark
            ? "linear-gradient(180deg, #071329 0%, #0d1e3d 50%, #061022 100%)"
            : "linear-gradient(180deg, #edf2fc 0%, #e1ebf9 50%, #eaf0fa 100%)",
          direction: direction,
        }}
      >
        {/* Top Wave */}
        <Box
          width="100%"
          sx={{
            position: "absolute",
            top: { xs: -12, sm: -22, md: -28 },
            left: 0,
            right: 0,
            zIndex: 3,
            transform: "rotate(180deg)",
            pointerEvents: "none",
          }}
        >
          <Wave />
        </Box>

        {/* Ambient Glow Orbs */}
        <Box
          sx={{
            position: "absolute",
            top: "25%",
            left: isArabic ? "auto" : "10%",
            right: isArabic ? "10%" : "auto",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: isDark
              ? "radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(14, 54, 124, 0.08) 0%, transparent 70%)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "25%",
            left: isArabic ? "10%" : "auto",
            right: isArabic ? "auto" : "10%",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: isDark
              ? "radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(160, 6, 81, 0.08) 0%, transparent 70%)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          {/* Header */}
          <Box textAlign="center" mb={{ xs: 6, md: 8 }} data-aos="fade-up">
            <Chip
              icon={<AutoAwesomeRoundedIcon sx={{ fontSize: "1rem !important", color: "inherit" }} />}
              label={isArabic ? "رحلة الفعالية في 3 خطوات" : "Simple 3-Step Journey"}
              sx={{
                bgcolor: isDark ? "rgba(160, 6, 81, 0.25)" : "rgba(160, 6, 81, 0.08)",
                color: isDark ? "#ff80aa" : "#a00651",
                fontWeight: 700,
                fontSize: "0.85rem",
                mb: 2,
                px: 1.5,
                py: 0.5,
                border: `1px solid ${isDark ? "rgba(255, 128, 170, 0.3)" : "rgba(160, 6, 81, 0.2)"}`,
              }}
            />
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.4rem", md: "3rem" },
                color: isDark ? "#ffffff" : "#0e367c",
                mb: 2,
                letterSpacing: "-0.5px",
              }}
            >
              {t("howItWorksTitle")}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: "700px",
                mx: "auto",
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: isDark ? "rgba(255, 255, 255, 0.75)" : "text.secondary",
                lineHeight: 1.7,
              }}
            >
              {t("howItWorksSubtitle")}
            </Typography>
          </Box>

          {/* Steps Grid */}
          <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">
            {steps.map((step, index) => (
              <Grid item xs={12} md={4} key={`step-${index}`}>
                <Paper
                  elevation={0}
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                  sx={{
                    p: { xs: 3.5, md: 4.5 },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "26px",
                    bgcolor: isDark ? "rgba(15, 23, 42, 0.75)" : "#ffffff",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: `1px solid ${
                      isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(14, 54, 124, 0.08)"
                    }`,
                    boxShadow: isDark
                      ? "0 14px 35px rgba(0, 0, 0, 0.35)"
                      : "0 14px 35px rgba(14, 54, 124, 0.07)",
                    position: "relative",
                    overflow: "hidden",
                    textAlign: isArabic ? "right" : "left",
                    transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      borderColor: step.color,
                      boxShadow: isDark
                        ? `0 22px 50px rgba(0,0,0,0.55), 0 0 30px ${step.glowColor}`
                        : `0 22px 50px rgba(14, 54, 124, 0.16), 0 0 25px ${step.glowColor}`,
                      "& .step-icon-box": {
                        transform: "scale(1.1) rotate(6deg)",
                        boxShadow: `0 12px 28px ${step.glowColor}`,
                      },
                    },
                  }}
                >
                  <Box>
                    {/* Top Row: Icon + Number Badge */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 3,
                      }}
                    >
                      <Box
                        className="step-icon-box"
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "18px",
                          background: `linear-gradient(135deg, ${step.color}, ${step.color}dd)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: `0 8px 24px ${step.glowColor}`,
                          transition: "all 0.35s ease",
                        }}
                      >
                        {step.icon}
                      </Box>

                      {/* Step Number Tag */}
                      <Box
                        sx={{
                          px: 2,
                          py: 0.6,
                          borderRadius: "14px",
                          bgcolor: isDark ? "rgba(255, 255, 255, 0.06)" : `${step.color}12`,
                          border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.12)" : `${step.color}30`}`,
                          color: isDark ? "#ffffff" : step.color,
                          fontWeight: 900,
                          fontSize: "1.1rem",
                          letterSpacing: "1px",
                          fontFamily: "monospace",
                        }}
                      >
                        {step.number}
                      </Box>
                    </Box>

                    {/* Step Stage Badge */}
                    <Typography
                      variant="caption"
                      sx={{
                        display: "inline-block",
                        color: step.color,
                        fontWeight: 800,
                        fontSize: "0.78rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.6px",
                        mb: 1,
                      }}
                    >
                      {step.badge}
                    </Typography>

                    {/* Step Title */}
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 800,
                        fontSize: { xs: "1.25rem", md: "1.4rem" },
                        mb: 1.5,
                        color: isDark ? "#ffffff" : "#0e367c",
                        lineHeight: 1.3,
                      }}
                    >
                      {step.title}
                    </Typography>

                    {/* Step Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: isDark ? "rgba(255, 255, 255, 0.72)" : "#4b5563",
                        lineHeight: 1.8,
                        fontSize: "0.95rem",
                        mb: 3,
                      }}
                    >
                      {step.description}
                    </Typography>
                  </Box>

                  {/* Feature Highlight Tags */}
                  <Box
                    sx={{
                      pt: 2.5,
                      borderTop: `1px dashed ${
                        isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(14, 54, 124, 0.1)"
                      }`,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    {step.tags.map((tag, tagIdx) => (
                      <Chip
                        key={`tag-${tagIdx}`}
                        size="small"
                        label={tag}
                        sx={{
                          bgcolor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(14, 54, 124, 0.05)",
                          color: isDark ? "rgba(255, 255, 255, 0.85)" : "#0e367c",
                          fontWeight: 600,
                          fontSize: "0.75rem",
                          borderRadius: "8px",
                          border: `1px solid ${
                            isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(14, 54, 124, 0.08)"
                          }`,
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* Bottom Wave */}
        <Box
          width="100%"
          sx={{
            position: "absolute",
            bottom: { xs: -12, sm: -22, md: -28 },
            left: 0,
            right: 0,
            zIndex: 3,
            pointerEvents: "none",
          }}
        >
          <Wave />
        </Box>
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
