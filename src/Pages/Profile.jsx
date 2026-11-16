'use client';

import React, { useState, useEffect } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Badge from "@mui/material/Badge";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import dayjs from "dayjs";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import { useTranslation } from "react-i18next";
import { useNavigate } from "../lib/router-compat";
import { useTheme } from "@mui/material";
import { alpha } from "@mui/material/styles";

// Icons
import EventIcon from "@mui/icons-material/Event";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ShareIcon from "@mui/icons-material/Share";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import QrCode2Icon from "@mui/icons-material/QrCode2";
import ExploreIcon from "@mui/icons-material/Explore";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

  const isDarkMode = theme.palette.mode === "dark";
  const primaryColor = isDarkMode
    ? theme.palette.primary.light
    : theme.palette.primary.main;

  const [userData, setUserData] = useState(null);
  const [createdEvents, setCreatedEvents] = useState([]);
  const [attendedEvents, setAttendedEvents] = useState([]);
  const [interestedEvents, setInterestedEvents] = useState([]);
  const [currentTab, setCurrentTab] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get(`${apiUrl}/eventy/users/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data;
        setUserData({
          id: data._id,
          name: data.name,
          email: data.email,
          phone: data.phone,
          profileImage: data.profileImage,
        });

        setCreatedEvents(Array.isArray(data.createdEvents) ? data.createdEvents : []);
        setAttendedEvents(Array.isArray(data.attendedEvents) ? data.attendedEvents : []);
        setInterestedEvents(
          Array.isArray(data.interestedEvents) ? data.interestedEvents : []
        );
      } catch (err) {
        console.error("Error fetching user profile:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      }
    };

    fetchProfile();
  }, [apiUrl, navigate]);

  const getInitial = (name) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return dayjs(dateString).format(
      i18n.language === "ar" ? "DD MMMM YYYY" : "MMM DD, YYYY"
    );
  };

  const handleOpenTicket = (event) => {
    setSelectedTicket(event);
    setQrModalOpen(true);
  };

  const handleCloseTicket = () => {
    setQrModalOpen(false);
    setSelectedTicket(null);
  };

  if (!userData) {
    return (
      <>
        <NavBar active={i18n.language === "ar" ? "الملف الشخصي" : "Profile"} />
        <Container sx={{ py: 14, textAlign: "center" }}>
          <Typography variant="h6" color="text.secondary">
            {i18n.language === "ar"
              ? "جاري تحميل بيانات الحساب..."
              : "Loading profile data..."}
          </Typography>
        </Container>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavBar active={i18n.language === "ar" ? "الملف الشخصي" : "Profile"} />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Profile Card Header */}
        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            background: isDarkMode
              ? `linear-gradient(135deg, ${alpha(primaryColor, 0.08)} 0%, ${alpha(
                  primaryColor,
                  0.02
                )} 100%)`
              : `linear-gradient(135deg, ${alpha(primaryColor, 0.08)} 0%, #ffffff 100%)`,
            border: `1px solid ${
              isDarkMode ? theme.palette.divider : alpha(primaryColor, 0.15)
            }`,
            mb: 4,
            p: { xs: 2.5, md: 4 },
          }}
        >
          <Grid container spacing={3} alignItems="center">
            {/* Avatar */}
            <Grid item xs={12} md={3} sx={{ textAlign: "center" }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              >
                {userData.profileImage ? (
                  <Avatar
                    src={userData.profileImage}
                    sx={{
                      width: 110,
                      height: 110,
                      mx: "auto",
                      border: `3px solid ${alpha(primaryColor, 0.3)}`,
                      boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                    }}
                  />
                ) : (
                  <Avatar
                    sx={{
                      width: 110,
                      height: 110,
                      mx: "auto",
                      fontSize: "2.8rem",
                      fontWeight: 700,
                      bgcolor: primaryColor,
                      color: "white",
                      border: `3px solid ${alpha(primaryColor, 0.3)}`,
                      boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                    }}
                  >
                    {getInitial(userData.name)}
                  </Avatar>
                )}
              </Badge>
            </Grid>

            {/* Info */}
            <Grid item xs={12} md={9}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 2,
                  mb: 1.5,
                }}
              >
                <Box>
                  <Typography variant="h4" fontWeight={800} sx={{ mb: 0.5 }}>
                    {userData.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {userData.email} {userData.phone ? `| +2 ${userData.phone}` : ""}
                  </Typography>
                </Box>

                <Button
                  variant="contained"
                  startIcon={<AddCircleOutlineIcon />}
                  onClick={() => navigate("/create/createSteps")}
                  sx={{
                    borderRadius: 3,
                    px: 3,
                    py: 1,
                    textTransform: "none",
                    fontWeight: 700,
                    background: `linear-gradient(135deg, ${primaryColor}, ${theme.palette.secondary.main})`,
                  }}
                >
                  {i18n.language === "ar" ? "إنشاء فعالية جديدة" : "Create New Event"}
                </Button>
              </Box>

              {/* Counters Chips */}
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ flexWrap: "wrap", gap: 1, mt: 2 }}
              >
                <Chip
                  icon={<ConfirmationNumberIcon />}
                  label={`${attendedEvents.length} ${
                    i18n.language === "ar" ? "تذكرة محجوزة" : "Booked Tickets"
                  }`}
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
                <Chip
                  icon={<EventIcon />}
                  label={`${createdEvents.length} ${
                    i18n.language === "ar" ? "فعاليات منشأة" : "Created Events"
                  }`}
                  color="secondary"
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
                <Chip
                  icon={<FavoriteIcon />}
                  label={`${interestedEvents.length} ${
                    i18n.language === "ar" ? "مهتم بها" : "Interested"
                  }`}
                  variant="outlined"
                  sx={{ fontWeight: 600 }}
                />
              </Stack>
            </Grid>
          </Grid>
        </Card>

        {/* Tabs Section */}
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
          <Tabs
            value={currentTab}
            onChange={(_, val) => setCurrentTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": {
                fontWeight: 700,
                fontSize: "1rem",
                textTransform: "none",
                minHeight: 52,
              },
            }}
          >
            <Tab
              icon={<ConfirmationNumberIcon />}
              iconPosition="start"
              label={
                i18n.language === "ar"
                  ? `تذاكري المحجوزة (${attendedEvents.length})`
                  : `My Bookings (${attendedEvents.length})`
              }
            />
            <Tab
              icon={<EventIcon />}
              iconPosition="start"
              label={
                i18n.language === "ar"
                  ? `فعالياتي المنشأة (${createdEvents.length})`
                  : `Created Events (${createdEvents.length})`
              }
            />
            <Tab
              icon={<FavoriteIcon />}
              iconPosition="start"
              label={
                i18n.language === "ar"
                  ? `الفعاليات المهتم بها (${interestedEvents.length})`
                  : `Interested (${interestedEvents.length})`
              }
            />
          </Tabs>
        </Box>

        {/* Tab 0: Attended / Booked Events */}
        {currentTab === 0 && (
          <Box>
            {attendedEvents.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 3,
                  bgcolor: isDarkMode
                    ? alpha(theme.palette.background.paper, 0.4)
                    : "#f8f9fa",
                  border: `1px dashed ${theme.palette.divider}`,
                }}
              >
                <ConfirmationNumberIcon
                  sx={{ fontSize: 60, color: "text.secondary", mb: 2 }}
                />
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {i18n.language === "ar"
                    ? "لم تقم بحجز أي تذاكر حتى الآن"
                    : "No booked events or tickets yet"}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  {i18n.language === "ar"
                    ? "استكشف الفعاليات المتاحة واحجز تذكرتك الأولى في خطوات بسيطة."
                    : "Explore available events and book your first ticket in seconds."}
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<ExploreIcon />}
                  onClick={() => navigate("/search")}
                  sx={{ borderRadius: 3, px: 3, py: 1 }}
                >
                  {i18n.language === "ar" ? "استكشف الفعاليات" : "Explore Events"}
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {attendedEvents.map((ev) => (
                  <Grid item xs={12} sm={6} md={4} key={ev._id}>
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        overflow: "hidden",
                        border: `1px solid ${theme.palette.divider}`,
                        bgcolor: isDarkMode
                          ? theme.palette.background.paper
                          : "#ffffff",
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        transition: "transform 0.2s, box-shadow 0.2s",
                        "&:hover": {
                          transform: "translateY(-4px)",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                        },
                      }}
                    >
                      <Box sx={{ position: "relative", height: 180 }}>
                        <CardMedia
                          component="img"
                          height="180"
                          image={ev.coverImage || "/default-event.jpg"}
                          alt={ev.name}
                          sx={{ objectFit: "cover" }}
                        />
                        <Chip
                          label={i18n.language === "ar" ? "تذكرة مؤكدة" : "Confirmed"}
                          color="success"
                          size="small"
                          sx={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                          {ev.name}
                        </Typography>
                        <Stack spacing={1} sx={{ mb: 2, flexGrow: 1 }}>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "flex", alignItems: "center", gap: 1 }}
                          >
                            <CalendarTodayIcon fontSize="inherit" color="primary" />
                            {formatDate(ev.startDate)} {ev.startTime ? `| ${ev.startTime}` : ""}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "flex", alignItems: "center", gap: 1 }}
                          >
                            <LocationOnIcon fontSize="inherit" color="primary" />
                            {ev.location?.city || ev.location?.address?.split(",")[0] || "Egypt"}
                          </Typography>
                        </Stack>

                        <Stack direction="row" spacing={1.5} sx={{ mt: "auto" }}>
                          <Button
                            fullWidth
                            variant="contained"
                            startIcon={<QrCode2Icon />}
                            onClick={() => handleOpenTicket(ev)}
                            sx={{ borderRadius: 2 }}
                          >
                            {i18n.language === "ar" ? "التذكرة وQR" : "Ticket & QR"}
                          </Button>
                          <Button
                            variant="outlined"
                            onClick={() => navigate(`/event/${ev._id}`)}
                            sx={{ borderRadius: 2 }}
                          >
                            {i18n.language === "ar" ? "التفاصيل" : "Details"}
                          </Button>
                        </Stack>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}

        {/* Tab 1: Created Events */}
        {currentTab === 1 && (
          <Box>
            {createdEvents.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 3,
                  bgcolor: isDarkMode
                    ? alpha(theme.palette.background.paper, 0.4)
                    : "#f8f9fa",
                  border: `1px dashed ${theme.palette.divider}`,
                }}
              >
                <EventIcon sx={{ fontSize: 60, color: "text.secondary", mb: 2 }} />
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {i18n.language === "ar"
                    ? "لم تقم بإنشاء أي فعاليات بعد"
                    : "You haven't created any events yet"}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  {i18n.language === "ar"
                    ? "ابدأ بتنظيم فعاليتك الخاصة الآن واستقبل الحجوزات بسهولة."
                    : "Organize your own event and start receiving bookings effortlessly."}
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<AddCircleOutlineIcon />}
                  onClick={() => navigate("/create/createSteps")}
                  sx={{ borderRadius: 3, px: 3, py: 1 }}
                >
                  {i18n.language === "ar" ? "إنشاء أول فعالية" : "Create First Event"}
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {createdEvents.map((ev) => (
                  <Grid item xs={12} sm={6} md={4} key={ev._id}>
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        overflow: "hidden",
                        border: `1px solid ${theme.palette.divider}`,
                        bgcolor: isDarkMode
                          ? theme.palette.background.paper
                          : "#ffffff",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Box sx={{ position: "relative", height: 180 }}>
                        <CardMedia
                          component="img"
                          height="180"
                          image={ev.coverImage || "/default-event.jpg"}
                          alt={ev.name}
                          sx={{ objectFit: "cover" }}
                        />
                        <Chip
                          label={
                            ev.approvalStatus === "approved"
                              ? i18n.language === "ar" ? "معتمد" : "Approved"
                              : i18n.language === "ar" ? "قيد المراجعة" : "Pending"
                          }
                          color={ev.approvalStatus === "approved" ? "success" : "warning"}
                          size="small"
                          sx={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                          {ev.name}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
                        >
                          <CalendarTodayIcon fontSize="inherit" color="primary" />
                          {formatDate(ev.startDate)}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                        >
                          <LocationOnIcon fontSize="inherit" color="primary" />
                          {ev.location?.city || ev.location?.address?.split(",")[0] || "Egypt"}
                        </Typography>

                        <Stack direction="row" spacing={1} sx={{ mt: "auto" }}>
                          <Button
                            fullWidth
                            variant="outlined"
                            onClick={() => navigate(`/event/${ev._id}`)}
                            sx={{ borderRadius: 2 }}
                          >
                            {i18n.language === "ar" ? "عرض الفعالية" : "View Event"}
                          </Button>
                        </Stack>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}

        {/* Tab 2: Interested Events */}
        {currentTab === 2 && (
          <Box>
            {interestedEvents.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 3,
                  bgcolor: isDarkMode
                    ? alpha(theme.palette.background.paper, 0.4)
                    : "#f8f9fa",
                  border: `1px dashed ${theme.palette.divider}`,
                }}
              >
                <FavoriteIcon sx={{ fontSize: 60, color: "text.secondary", mb: 2 }} />
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {i18n.language === "ar"
                    ? "لا توجد فعاليات في قائمة الاهتمامات"
                    : "No interested events yet"}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  {i18n.language === "ar"
                    ? "عند تصفح الفعاليات، اضغط على أيقونة القلب لحفظها هنا والرجوع إليها لاحقاً."
                    : "When browsing events, click the bookmark icon to save them here for later."}
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<ExploreIcon />}
                  onClick={() => navigate("/search")}
                  sx={{ borderRadius: 3, px: 3, py: 1 }}
                >
                  {i18n.language === "ar" ? "تصفح الفعاليات" : "Browse Events"}
                </Button>
              </Paper>
            ) : (
              <Grid container spacing={3}>
                {interestedEvents.map((ev) => (
                  <Grid item xs={12} sm={6} md={4} key={ev._id}>
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        overflow: "hidden",
                        border: `1px solid ${theme.palette.divider}`,
                        bgcolor: isDarkMode
                          ? theme.palette.background.paper
                          : "#ffffff",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <CardMedia
                        component="img"
                        height="180"
                        image={ev.coverImage || "/default-event.jpg"}
                        alt={ev.name}
                        sx={{ objectFit: "cover" }}
                      />
                      <Box sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                          {ev.name}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
                        >
                          <LocationOnIcon fontSize="inherit" color="primary" />
                          {ev.location?.city || ev.location?.address?.split(",")[0] || "Egypt"}
                        </Typography>
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => navigate(`/event/${ev._id}`)}
                          sx={{ mt: "auto", borderRadius: 2 }}
                        >
                          {i18n.language === "ar" ? "حجز أو عرض التفاصيل" : "Book or View"}
                        </Button>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        )}

        {/* Ticket & QR Code Dialog */}
        <Dialog
          open={qrModalOpen}
          onClose={handleCloseTicket}
          maxWidth="xs"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 4, p: 2, textAlign: "center" },
          }}
        >
          <DialogTitle sx={{ fontWeight: 800 }}>
            {i18n.language === "ar" ? "تذكرة الدخول الإلكترونية" : "E-Ticket Pass"}
          </DialogTitle>
          <DialogContent>
            {selectedTicket && (
              <Box sx={{ py: 2 }}>
                <Typography variant="h6" fontWeight={700} color="primary" gutterBottom>
                  {selectedTicket.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {formatDate(selectedTicket.startDate)} | {selectedTicket.startTime || "8:00 PM"}
                </Typography>
                <Typography variant="caption" display="block" color="text.secondary" sx={{ mb: 3 }}>
                  {selectedTicket.location?.address || "Egypt"}
                </Typography>

                {/* QR Code Placeholder Graphic */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    display: "inline-block",
                    bgcolor: "grey.100",
                    borderRadius: 3,
                    border: "2px dashed #999",
                    mb: 2,
                  }}
                >
                  <QrCode2Icon sx={{ fontSize: 130, color: "#000" }} />
                  <Typography variant="caption" display="block" sx={{ fontFamily: "monospace", mt: 1 }}>
                    {selectedTicket.attendance?.qrCode || selectedTicket._id}
                  </Typography>
                </Paper>

                <Typography variant="caption" color="text.secondary" display="block">
                  {i18n.language === "ar"
                    ? "أظهر هذا الرمز عند بوابة الدخول للتحقق السريع."
                    : "Present this QR code at the entrance for instant check-in."}
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ justifyContent: "center" }}>
            <Button onClick={handleCloseTicket} variant="outlined" sx={{ borderRadius: 2, px: 4 }}>
              {i18n.language === "ar" ? "إغلاق" : "Close"}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>

      <Footer />
    </>
  );
}
