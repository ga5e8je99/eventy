'use client';

import { useTheme } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Alert from '@mui/material/Alert';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import axios from "axios";

import LoginImage from "../assets/Image/Login/login.png";
import SignUpImage from "../assets/Image/Login/signUp.png";
import LogoEn from "../assets/Image/Logo/whiteLogoEn.png";
import LogoAr from "../assets/Image/Logo/whiteLogoAr.png";
import DarkLogoAr from "../assets/Image/Logo/blackLogoAr.png";
import DarkLogoEn from "../assets/Image/Logo/blackLogoEn.png";

export default function Login() {
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t, i18n } = useTranslation("login");
  const currentLanguage = i18n.language;
  const direction = currentLanguage === "ar" ? "rtl" : "ltr";

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [alertSeverity, setAlertSeverity] = useState("error");
  const [alertOpen, setAlertOpen] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [userData, setUserData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const apiURL = process.env.NEXT_PUBLIC_API_URL || "";

  // Load saved email if Remember Me was previously checked
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("savedEmail");
      if (saved) {
        setLoginData((prev) => ({ ...prev, email: saved }));
        setRememberMe(true);
      }
    }
  }, []);

  const currentBgImage = isLoginMode
    ? LoginImage?.src || LoginImage
    : SignUpImage?.src || SignUpImage;

  const activeLogo =
    currentLanguage === "ar"
      ? theme.palette.mode === "light"
        ? DarkLogoAr
        : LogoAr
      : theme.palette.mode === "light"
      ? DarkLogoEn
      : LogoEn;

  const activeLogoSrc = activeLogo?.src || activeLogo;

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexPhone = /^[0-9]{10,15}$/;

  const showAlert = (message, severity = "error") => {
    setErrorMessage(message);
    setAlertSeverity(severity);
    setAlertOpen(1);
    setTimeout(() => {
      setAlertOpen(0);
    }, 4000);
  };

  const handelSingUp = async () => {
    if (loading) return;

    if (
      !userData.name.trim() ||
      !userData.email.trim() ||
      !userData.password ||
      !userData.confirmPassword
    ) {
      showAlert(
        currentLanguage === "ar"
          ? "برجاء ملء جميع الحقول المطلوبة"
          : "Please fill in all required fields"
      );
      return;
    }

    if (!regexEmail.test(userData.email.trim())) {
      showAlert(
        currentLanguage === "ar"
          ? "البريد الإلكتروني غير صالح"
          : "Invalid email address"
      );
      return;
    }

    if (userData.phone && !regexPhone.test(userData.phone.trim())) {
      showAlert(
        currentLanguage === "ar"
          ? "رقم الهاتف غير صالح (يجب أن يكون من 10 إلى 15 رقماً)"
          : "Phone number must be 10 to 15 digits"
      );
      return;
    }

    if (userData.password.length < 6) {
      showAlert(
        currentLanguage === "ar"
          ? "كلمة المرور يجب أن لا تقل عن 6 أحرف"
          : "Password must be at least 6 characters"
      );
      return;
    }

    if (userData.password !== userData.confirmPassword) {
      showAlert(
        currentLanguage === "ar"
          ? "كلمتا المرور غير متطابقتين"
          : "Passwords do not match"
      );
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${apiURL}/eventy/users/signup`, {
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        phone: userData.phone.trim(),
        password: userData.password,
        confirmPassword: userData.confirmPassword,
      });

      showAlert(
        currentLanguage === "ar"
          ? "تم إنشاء الحساب بنجاح! يتم التحويل لتأكيد البريد..."
          : "Account created! Redirecting to email verification...",
        "success"
      );

      setTimeout(() => {
        router.push(
          "/verify-email/" + encodeURIComponent(userData.email.trim().toLowerCase())
        );
      }, 1000);
    } catch (error) {
      console.error("Sign up error:", error);
      let msg = "";
      if (error.response?.data?.error) {
        msg = error.response.data.error;
      } else if (error.response?.data?.message) {
        msg = error.response.data.message;
      } else if (error.message) {
        msg = error.message;
      } else {
        msg =
          currentLanguage === "ar"
            ? "حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة لاحقاً"
            : "Registration failed, please try again later";
      }
      showAlert(typeof msg === "string" ? msg : JSON.stringify(msg), "error");
    } finally {
      setLoading(false);
    }
  };

  const handelLogin = async () => {
    if (loading) return;

    if (!loginData.email.trim() || !loginData.password) {
      showAlert(
        currentLanguage === "ar"
          ? "برجاء إدخال البريد الإلكتروني وكلمة المرور"
          : "Please enter email and password"
      );
      return;
    }

    if (!regexEmail.test(loginData.email.trim())) {
      showAlert(
        currentLanguage === "ar"
          ? "البريد الإلكتروني غير صالح"
          : "Invalid email address"
      );
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${apiURL}/eventy/users/login`, {
        email: loginData.email.trim().toLowerCase(),
        password: loginData.password,
      });

      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
        if (response.data.user?._id) {
          localStorage.setItem("id", response.data.user._id);
        }

        if (rememberMe) {
          localStorage.setItem("savedEmail", loginData.email.trim());
        } else {
          localStorage.removeItem("savedEmail");
        }

        showAlert(
          currentLanguage === "ar"
            ? "تم تسجيل الدخول بنجاح! جاري التوجيه..."
            : "Login successful! Redirecting...",
          "success"
        );

        setTimeout(() => {
          window.location.href = "/home";
        }, 500);
      } else {
        throw new Error("No token returned");
      }
    } catch (error) {
      console.error("Login error:", error);
      let msg = "";
      if (error.response?.data?.error) {
        msg = error.response.data.error;
        if (msg === "Account not verified. Please verify first.") {
          showAlert(
            currentLanguage === "ar"
              ? "الحساب غير مفعل. يتم تحويلك لصفحة التحقق..."
              : "Account not verified. Redirecting to verification...",
            "warning"
          );
          setTimeout(() => {
            router.push(
              "/verify-email/" + encodeURIComponent(loginData.email.trim().toLowerCase())
            );
          }, 1500);
          return;
        }
      } else if (error.response?.data?.message) {
        msg = error.response.data.message;
      } else if (error.message) {
        msg = error.message;
      } else {
        msg =
          currentLanguage === "ar"
            ? "بيانات الدخول غير صحيحة"
            : "Invalid credentials";
      }
      showAlert(typeof msg === "string" ? msg : JSON.stringify(msg), "error");
    } finally {
      setLoading(false);
    }
  };

  const gradientOverlay =
    theme.palette.mode === "light"
      ? "rgba(14,55,124,0.35), rgba(14,55,124,0.35) , rgba(249,249,249,0.35), rgba(249,249,249,0.85)"
      : "rgba(14,55,124,0.55), rgba(14,55,124,0.55), rgba(18,18,18,0.55), rgba(18,18,18,0.55)";

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        position: "relative",
        backgroundImage: `linear-gradient(to bottom, ${gradientOverlay}), url(${currentBgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        direction: direction,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 4, md: 0 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container sx={{ minHeight: { xs: "auto", md: "min(85vh, 680px)" }, position: "relative" }}>
          {/* Form Side */}
          <Grid
            item
            size={{ sm: 12, md: 6 }}
            sx={{
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              p: { xs: 3, sm: 5 },
              borderRadius: { xs: 3, md: isLoginMode ? "8px 0 0 8px" : "0 8px 8px 0" },
              backgroundColor:
                theme.palette.mode === "light" ? "#fff" : "#121212",
              position: isMobile ? "static" : "absolute",
              top: 0,
              height: "100%",
              width: isMobile ? "100%" : "50%",
              left: isLoginMode ? 0 : "50%",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              zIndex: 10,
            }}
          >
            {isLoginMode ? (
              <>
                <Typography variant="h4" fontWeight={700}>
                  {t("login.titleSlider1")}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ mt: 1, color: "text.secondary" }}
                >
                  {t("login.descriptionSlider1")}
                </Typography>

                <FormControl
                  fullWidth
                  margin="normal"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2.5,
                    mt: 3,
                  }}
                >
                  <TextField
                    label={t("login.emailPlaceholder")}
                    variant="outlined"
                    type="email"
                    fullWidth
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({ ...loginData, email: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelLogin();
                    }}
                  />

                  <TextField
                    label={t("login.passwordPlaceholder")}
                    type={showPassword ? "text" : "password"}
                    variant="outlined"
                    fullWidth
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({ ...loginData, password: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelLogin();
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                            aria-label="toggle password visibility"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                    }}
                  >
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          sx={{
                            color:
                              theme.palette.mode === "dark"
                                ? "#ffffff"
                                : "#000000",
                            "&.Mui-checked": {
                              color:
                                theme.palette.mode === "dark"
                                  ? theme.palette.primary.light
                                  : theme.palette.primary.main,
                            },
                          }}
                        />
                      }
                      label={t("login.rememberMe")}
                    />

                    <Typography
                      variant="body2"
                      sx={{
                        color:
                          theme.palette.mode === "dark"
                            ? theme.palette.primary.light
                            : theme.palette.primary.main,
                        cursor: "pointer",
                        fontWeight: 500,
                        "&:hover": { textDecoration: "underline" },
                      }}
                      onClick={() => {
                        showAlert(
                          currentLanguage === "ar"
                            ? "يرجى التواصل مع الدعم الفني لإعادة تعيين كلمة المرور"
                            : "Please contact support to reset your password",
                          "info"
                        );
                      }}
                    >
                      {t("login.forgotPassword")}
                    </Typography>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{
                      backgroundColor:
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.light
                          : theme.palette.primary.main,
                      mt: 1,
                      py: 1.3,
                      fontSize: "1rem",
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                    onClick={handelLogin}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      t("login.loginButton")
                    )}
                  </Button>
                </FormControl>

                <Typography
                  variant="body2"
                  sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}
                >
                  {t("login.signUpNoAccount")}{" "}
                  <Box
                    component="span"
                    onClick={() => {
                      setIsLoginMode(false);
                      setAlertOpen(0);
                    }}
                    sx={{
                      color:
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.light
                          : theme.palette.primary.main,
                      fontWeight: 700,
                      cursor: "pointer",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {t("login.signUp")}
                  </Box>
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ mt: 2, textAlign: "center", color: "text.secondary" }}
                >
                  {t("login.copyright")}
                </Typography>
              </>
            ) : (
              <>
                <Typography variant="h4" fontWeight={700}>
                  {t("signUp.titleSlider1")}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ mt: 1, color: "text.secondary" }}
                >
                  {t("signUp.descriptionSlider1")}
                </Typography>

                <FormControl
                  fullWidth
                  margin="normal"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2.5,
                  }}
                >
                  <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
                    <TextField
                      label={t("signUp.fullNamePlaceholder")}
                      variant="outlined"
                      fullWidth
                      value={userData.name}
                      onChange={(e) =>
                        setUserData({ ...userData, name: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handelSingUp();
                      }}
                    />
                    <TextField
                      label={t("signUp.phonePlaceholder")}
                      variant="outlined"
                      fullWidth
                      value={userData.phone}
                      onChange={(e) =>
                        setUserData({ ...userData, phone: e.target.value })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handelSingUp();
                      }}
                    />
                  </Box>

                  <TextField
                    label={t("signUp.emailPlaceholder")}
                    variant="outlined"
                    type="email"
                    fullWidth
                    value={userData.email}
                    onChange={(e) =>
                      setUserData({ ...userData, email: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelSingUp();
                    }}
                  />

                  <TextField
                    label={t("signUp.passwordPlaceholder")}
                    type={showPassword ? "text" : "password"}
                    variant="outlined"
                    fullWidth
                    value={userData.password}
                    onChange={(e) =>
                      setUserData({ ...userData, password: e.target.value })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelSingUp();
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <TextField
                    label={t("signUp.confirmPasswordPlaceholder")}
                    type={showConfirmPassword ? "text" : "password"}
                    variant="outlined"
                    fullWidth
                    value={userData.confirmPassword}
                    onChange={(e) =>
                      setUserData({
                        ...userData,
                        confirmPassword: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handelSingUp();
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            edge="end"
                          >
                            {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  <Button
                    variant="contained"
                    fullWidth
                    disabled={loading}
                    sx={{
                      backgroundColor:
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.light
                          : theme.palette.primary.main,
                      mt: 1,
                      py: 1.3,
                      fontSize: "1rem",
                      fontWeight: 600,
                      borderRadius: 2,
                    }}
                    onClick={handelSingUp}
                  >
                    {loading ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      t("signUp.signUpButton")
                    )}
                  </Button>
                </FormControl>

                <Typography
                  variant="body2"
                  sx={{ mt: 3, textAlign: "center", color: "text.secondary" }}
                >
                  {t("signUp.alreadyHaveAccount")}
                  <Box
                    component="span"
                    onClick={() => {
                      setIsLoginMode(true);
                      setAlertOpen(0);
                    }}
                    sx={{
                      color:
                        theme.palette.mode === "dark"
                          ? theme.palette.primary.light
                          : theme.palette.primary.main,
                      fontWeight: 700,
                      cursor: "pointer",
                      "&:hover": { textDecoration: "underline" },
                    }}
                  >
                    {t("signUp.login")}
                  </Box>
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ mt: 2, textAlign: "center", color: "text.secondary" }}
                >
                  {t("login.copyright")}
                </Typography>
              </>
            )}
          </Grid>

          {/* Right/Info Side */}
          <Grid
            item
            size={{ sm: 0, md: 6 }}
            sx={{
              display: isMobile ? "none" : "block",
              backgroundImage: `linear-gradient(to bottom, ${gradientOverlay}), url(${currentBgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              borderRadius: isLoginMode ? "0 8px 8px 0" : "8px 0 0 8px",
              position: "absolute",
              top: 0,
              height: "100%",
              width: "50%",
              right: isLoginMode ? 0 : "50%",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              zIndex: 9,
            }}
          >
            <Container
              maxWidth="sm"
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 4,
                  borderRadius: 3,
                  backdropFilter: "blur(6px)",
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(18,18,18,0.72)"
                      : "rgba(255,255,255,0.85)",
                }}
              >
                <Box mb={2}>
                  <img
                    src={activeLogoSrc}
                    alt="Eventy Logo"
                    width={200}
                  />
                </Box>
                <Typography
                  variant="h3"
                  sx={{
                    color: theme.palette.mode === "dark" ? "#fff" : "#121212",
                    textAlign: "center",
                    fontWeight: 800,
                    letterSpacing: "1px",
                    lineHeight: 1.2,
                  }}
                >
                  {isLoginMode
                    ? t("login.titleSlider2")
                    : t("signUp.titleSlider2")}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color:
                      theme.palette.mode === "dark" ? "#dcdcdc" : "#232323ff",
                    textAlign: "center",
                    mt: 2,
                    maxWidth: "420px",
                    mx: "auto",
                  }}
                >
                  {isLoginMode
                    ? t("login.descriptionSlider2")
                    : t("signUp.descriptionSlider2")}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color:
                      theme.palette.mode === "dark" ? "#dcdcdc" : "#2f2f2fff",
                    textAlign: "center",
                    mt: 2,
                    maxWidth: "420px",
                    mx: "auto",
                  }}
                >
                  {isLoginMode
                    ? t("login.joinSubtitle")
                    : t("signUp.joinSubtitle")}
                </Typography>
              </Box>
            </Container>
          </Grid>
        </Grid>
      </Container>

      {/* Alert Notification */}
      <Alert
        severity={alertSeverity}
        sx={{
          zIndex: 1400,
          position: "fixed",
          top: 24,
          left: "50%",
          transform: "translateX(-50%)",
          boxShadow: 3,
          minWidth: 320,
        }}
        style={{
          opacity: alertOpen,
          pointerEvents: alertOpen ? "auto" : "none",
          transition: "opacity 0.4s ease-in-out",
        }}
      >
        {errorMessage}
      </Alert>
    </Box>
  );
}
