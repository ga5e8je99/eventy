'use client';

import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
  Stack,
  TextField,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useParams } from "../lib/router-compat";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useRef, useState, useEffect } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function VerifyEmail() {
  const { email } = useParams();
  const theme = useTheme();
  const decodedEmail = email ? decodeURIComponent(email).trim().toLowerCase() : "";
  const apiURL = process.env.NEXT_PUBLIC_API_URL || "";
  const { t, i18n } = useTranslation("verifyEmail");
  const isArabic = i18n.language === "ar";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  const [alertInfo, setAlertInfo] = useState({ open: false, message: "", severity: "error" });
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [cooldown]);

  const showAlert = (message, severity = "error") => {
    setAlertInfo({ open: true, message, severity });
    setTimeout(() => {
      setAlertInfo((prev) => ({ ...prev, open: false }));
    }, 5000);
  };

  // === Improved OTP Logic ===
  const handleOtpChange = (value, index) => {
    const filtered = value.replace(/[^0-9]/g, "");

    // منع الإدخال بدون ملء السابق
    if (index > 0 && otp[index - 1] === "") return;

    const newOtp = [...otp];
    newOtp[index] = filtered;
    setOtp(newOtp);

    if (filtered && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      const newOtp = [...otp];

      if (otp[index] === "") {
        if (index > 0) inputRefs.current[index - 1]?.focus();
      } else {
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = async () => {
    const enteredOtp = otp.join("").trim();
    if (enteredOtp.length < 6) {
      showAlert(
        isArabic ? "برجاء إدخال الـ 6 أرقام الخاصة بكود التفعيل" : "Please enter the 6-digit verification code"
      );
      return;
    }

    setIsVerifying(true);
    try {
      const response = await axios.post(`${apiURL}/eventy/users/verify`, {
        email: decodedEmail,
        code: enteredOtp,
      });

      showAlert(
        isArabic ? "تم تفعيل الحساب بنجاح! يتم التحويل..." : "Account verified successfully! Redirecting...",
        "success"
      );

      localStorage.setItem("email", JSON.stringify(response.data.user.email));
      localStorage.setItem("token", response.data.token);

      setTimeout(() => {
        window.location.href = "/";
      }, 1200);
    } catch (error) {
      const msg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        (isArabic ? "فشل التحقق من الكود، يرجى المحاولة مرة أخرى" : "Verification failed, please try again");
      showAlert(msg, "error");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;

    if (!decodedEmail) {
      showAlert(isArabic ? "البريد الإلكتروني غير متوفر" : "Email address is missing");
      return;
    }

    setIsResending(true);
    try {
      const response = await axios.post(`${apiURL}/eventy/users/resend-verification`, {
        email: decodedEmail,
      });

      showAlert(
        response.data?.message ||
          (isArabic
            ? "تمت إعادة إرسال كود التفعيل إلى بريدك الإلكتروني"
            : "Verification code resent to your email"),
        "success"
      );
      setCooldown(60); // 60s cooldown
    } catch (error) {
      const msg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        (isArabic ? "فشل إعادة إرسال الكود" : "Failed to resend code");
      showAlert(msg, "error");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: `linear-gradient(
          180deg,
          ${
            theme.palette.mode === "dark"
              ? theme.palette.primary.light
              : theme.palette.primary.main
          } 0%,
          ${theme.palette.primary.light} 30%,
          ${theme.palette.mode === "light" ? "#f9f9f9" : "#121212"} 100%
        )`,
        p: 2,
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          p: 5,
          borderRadius: "20px",
          textAlign: "center",
          backgroundColor:
            theme.palette.mode === "light" ? "#ffffffdd" : "#1e1e1edd",
          backdropFilter: "blur(8px)",
          boxShadow: "0 0 25px rgba(0,0,0,0.18)",
        }}
      >
        <Typography variant="h4" fontWeight={800} mb={2} letterSpacing={1}>
          {t("title")}
        </Typography>

        <Typography variant="body1" color="text.secondary" mb={4}>
          {t("description")}
        </Typography>

        {decodedEmail && (
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: theme.palette.primary.main,
              mb: 3,
              direction: "ltr",
            }}
          >
            {decodedEmail}
          </Typography>
        )}

        <Stack
          direction="row"
          spacing={1.5}
          justifyContent="center"
          mb={4}
          sx={{ direction: "ltr" }}
        >
          {otp.map((digit, index) => (
            <TextField
              key={`otp-${index}`}
              inputRef={(el) => (inputRefs.current[index] = el)}
              value={digit}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleOtpKeyDown(e, index)}
              inputProps={{
                maxLength: 1,
                style: {
                  textAlign: "center",
                  fontSize: "22px",
                  fontWeight: 800,
                  padding: "10px",
                },
              }}
              sx={{
                width: "50px",
              }}
            />
          ))}
        </Stack>

        <Button
          variant="contained"
          fullWidth
          disabled={isVerifying}
          sx={{ mt: 2, py: 1.2, fontWeight: 700, borderRadius: "12px" }}
          endIcon={isVerifying ? <CircularProgress size={20} color="inherit" /> : <CheckCircleIcon />}
          onClick={handleVerify}
        >
          {isVerifying
            ? isArabic
              ? "جاري التحقق..."
              : "Verifying..."
            : t("verifyButton")}
        </Button>

        <Typography variant="body2" mt={3}>
          {t("didntReceiveCode")}{" "}
          <span
            style={{
              textDecoration: cooldown > 0 ? "none" : "underline",
              cursor: cooldown > 0 || isResending ? "not-allowed" : "pointer",
              color: cooldown > 0 ? "#888" : theme.palette.primary.main,
              fontWeight: 600,
            }}
            onClick={cooldown > 0 || isResending ? undefined : handleResend}
          >
            {isResending
              ? isArabic
                ? "جاري الإرسال..."
                : "Sending..."
              : cooldown > 0
              ? `${t("resendLink")} (${cooldown}s)`
              : t("resendLink")}
          </span>
        </Typography>
      </Container>

      {alertInfo.open && (
        <Alert
          severity={alertInfo.severity}
          sx={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            boxShadow: 3,
            minWidth: "300px",
          }}
          onClose={() => setAlertInfo((prev) => ({ ...prev, open: false }))}
        >
          {alertInfo.message}
        </Alert>
      )}
    </Box>
  );
}
