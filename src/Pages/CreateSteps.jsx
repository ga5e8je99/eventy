'use client';

import { useState , useRef, useContext } from "react";
import dynamic from "next/dynamic";
import axios from "axios";
import { useNavigate } from "../lib/router-compat";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import CircularProgress from "@mui/material/CircularProgress";
import InputAdornment from "@mui/material/InputAdornment";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";
import ImageIcon from "@mui/icons-material/Image";
const Location = dynamic(() => import("../Components/Location"), { ssr: false });
import { LocationContext } from "../Contexts/LocationContect";

export default function CreateSteps() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [open, setOpen] = useState(false);
  const locationContext = useContext(LocationContext) || {};
  const location = locationContext.location || {};

  const [dataForm, setDataForm] = useState({
    name: "",
    description: "",
    category: "",
    customCategory: "",
    type: "Offline",
    isRecurring: "Not Annual",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    location: {
      address: location.address || "Cairo, Egypt",
      latitude: location.latitude || 30.0444,
      longitude: location.longitude || 31.2357,
      city: location.governorate || "Cairo",
      country: "Egypt",
    },
    city: location.governorate || "Cairo",
    coverImage: "",
    images: [],
    ticketPrice: 0,
    ticketTiers: [{ tierName: "General Admission", price: 0 }],
    capacity: 100,
    isPublic: true,
    hostCompany: "",
  });

  const steps = [
    i18n.language === "ar" ? "المعلومات الأساسية" : "Basic Information",
    i18n.language === "ar" ? "الصور والغلاف" : "Images & Media",
    i18n.language === "ar" ? "الموقع والمواعيد" : "Location & Timing",
    i18n.language === "ar" ? "التذاكر والأسعار" : "Tickets & Pricing",
    i18n.language === "ar" ? "مراجعة وتأكيد" : "Review & Publish",
  ];
  const fileUploadStyles = {
    uploadArea: {
      border: "2px dashed #ccc",
      borderRadius: "8px",
      padding: "40px 20px",
      textAlign: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "&:hover": {
        borderColor: "#1976d2",
        backgroundColor: "rgba(25, 118, 210, 0.04)",
      },
    },
  };
  const handleInputChange = (field, value) => {
    if (field.includes(".")) {
      const [parent, child] = field.split(".");
      setDataForm((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value,
        },
      }));
    } else {
      setDataForm((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };
    const ImageUploadButton = ({ type, multiple = false, onUpload }) => {
    const fileInputRef = useRef(null);
    
    return (
      <>
        <Button
          variant="contained"
          component="label"
          startIcon={<CloudUploadIcon />}
          onClick={() => fileInputRef.current?.click()}
        >
          {type === 'cover' ? 'Upload Cover Image' : 'Upload Images'}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple={multiple}
            hidden
            onChange={(e) => onUpload(type, e.target.files)}
          />
        </Button>
      </>
    );
  };
  const handleAddTicketTier = () => {
    const newTier = {
      tierName: `Tier ${dataForm.ticketTiers.length + 1}`,
      price: 0,
    };
    setDataForm((prev) => ({
      ...prev,
      ticketTiers: [...prev.ticketTiers, newTier],
    }));
  };

  const handleRemoveTicketTier = (index) => {
    if (dataForm.ticketTiers.length > 1) {
      setDataForm((prev) => ({
        ...prev,
        ticketTiers: prev.ticketTiers.filter((_, i) => i !== index),
      }));
    }
  };

  const handleTicketTierChange = (index, field, value) => {
    const updatedTiers = [...dataForm.ticketTiers];
    updatedTiers[index][field] = value;
    setDataForm((prev) => ({
      ...prev,
      ticketTiers: updatedTiers,
    }));
  };

  const handleNext = () => {
    // Step 0 validation
    if (activeStep === 0) {
      if (!dataForm.name.trim() || !dataForm.description.trim() || !dataForm.category || !dataForm.type) {
        setErrorMsg(
          i18n.language === "ar"
            ? "يرجى ملء جميع الحقول المطلوبة (اسم الفعالية، الوصف، الفئة، والنوع)"
            : "Please fill all required fields (Name, Description, Category, Type)"
        );
        setOpen(true);
        return;
      }
    }

    // Step 1: Default cover image if none uploaded
    if (activeStep === 1) {
      if (!dataForm.coverImage) {
        setDataForm((prev) => ({
          ...prev,
          coverImage:
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
        }));
      }
    }

    // Step 2: Timing and location
    if (activeStep === 2) {
      if (!dataForm.startDate || !dataForm.endDate || !dataForm.startTime || !dataForm.endTime) {
        setErrorMsg(
          i18n.language === "ar"
            ? "يرجى تحديد تواريخ وأوقات الفعالية كاملة"
            : "Please fill all event dates and times"
        );
        setOpen(true);
        return;
      }
      if (!dataForm.location?.address) {
        setDataForm((prev) => ({
          ...prev,
          location: {
            address: prev.location?.address || "Cairo, Egypt",
            latitude: Number(prev.location?.latitude) || 30.0444,
            longitude: Number(prev.location?.longitude) || 31.2357,
            city: prev.city || "Cairo",
            country: "Egypt",
          },
        }));
      }
    }

    // Step 3: Capacity
    if (activeStep === 3) {
      if (!dataForm.capacity || dataForm.capacity < 1) {
        setErrorMsg(
          i18n.language === "ar"
            ? "يرجى تحديد سعة الحضور (شخص واحد على الأقل)"
            : "Please set event capacity (at least 1)"
        );
        setOpen(true);
        return;
      }
      const firstPrice = Number(dataForm.ticketTiers?.[0]?.price) || 0;
      setDataForm((prev) => ({ ...prev, ticketPrice: firstPrice }));
    }

    setErrorMsg("");
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setErrorMsg("");
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSend = async () => {
    setLoading(true);
    setResponseData(null);
    setErrorMsg("");

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "";
      const url = `${apiBase}/eventy/events`;
      const token = localStorage.getItem("token") || "";

      if (!token) {
        setErrorMsg(
          i18n.language === "ar"
            ? "يرجى تسجيل الدخول أولاً لإنشاء الفعالية"
            : "Please login first to create an event"
        );
        setOpen(true);
        setLoading(false);
        return;
      }

      // Ensure location has non-empty valid coordinates
      const payload = {
        ...dataForm,
        capacity: Number(dataForm.capacity) || 50,
        ticketPrice: Number(dataForm.ticketTiers?.[0]?.price) || 0,
        coverImage:
          dataForm.coverImage ||
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
        location: {
          address: dataForm.location?.address || "Cairo, Egypt",
          latitude: Number(dataForm.location?.latitude) || 30.0444,
          longitude: Number(dataForm.location?.longitude) || 31.2357,
          city: dataForm.city || "Cairo",
          country: "Egypt",
        },
      };

      const res = await axios.post(url, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const successText =
        i18n.language === "ar"
          ? "تم إنشاء الفعالية بنجاح!"
          : "Event created successfully!";
      setResponseData(successText);
      setOpen(true);

      const createdId = res.data.event?._id;
      setTimeout(() => {
        if (createdId) {
          navigate(`/event/${createdId}`);
        } else {
          navigate("/profile");
        }
      }, 1500);
    } catch (err) {
      console.error("Create event error:", err?.response || err.message || err);
      const serverMsg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Request failed";
      setErrorMsg(
        typeof serverMsg === "string" ? serverMsg : JSON.stringify(serverMsg)
      );
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setOpen(false);
  };
  
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Basic Information
            </Typography>
            <TextField
              label="Event Name"
              value={dataForm.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              variant="outlined"
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Description"
              value={dataForm.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              variant="outlined"
              fullWidth
              margin="normal"
              multiline
              rows={4}
              required
            />
            <TextField
              select
              label="Category"
              value={dataForm.category}
              onChange={(e) => handleInputChange("category", e.target.value)}
              variant="outlined"
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="Sports">Sports</MenuItem>
              <MenuItem value="Music">Music</MenuItem>
              <MenuItem value="Tech">Tech</MenuItem>
              <MenuItem value="Arts">Arts & Culture</MenuItem>
              <MenuItem value="Business">Business</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
            {dataForm.category === "Other" && (
              <TextField
                label="Custom Category"
                value={dataForm.customCategory}
                onChange={(e) =>
                  handleInputChange("customCategory", e.target.value)
                }
                variant="outlined"
                fullWidth
                margin="normal"
                required
              />
            )}
            <TextField
              select
              label="Event Type"
              value={dataForm.type}
              onChange={(e) => handleInputChange("type", e.target.value)}
              variant="outlined"
              fullWidth
              margin="normal"
              required
            >
              <MenuItem value="Offline">Offline</MenuItem>
              <MenuItem value="Online">Online</MenuItem>
              <MenuItem value="Hybrid">Hybrid</MenuItem>
            </TextField>
          </Box>
        );

        case 1:
          return (
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" gutterBottom color="primary">
                Event Images
              </Typography>
              
              {/* Cover Image Upload */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Cover Image *
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    This will be the main image displayed for your event
                  </Typography>
                </Typography>
                
                {dataForm.coverImage ? (
                  <Card sx={{ maxWidth: 400, mb: 2 }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={dataForm.coverImage}
                      alt="Cover preview"
                      sx={{ objectFit: "cover" }}
                    />
                    <CardActions sx={{ justifyContent: "space-between" }}>
                      <Button
                        size="small"
                        startIcon={<ImageIcon />}
                        onClick={() => window.open(dataForm.coverImage, "_blank")}
                      >
                        View Full Size
                      </Button>
                      <Button
                        size="small"
                        startIcon={<DeleteIcon />}
                        onClick={() => handleInputChange("coverImage", "")}
                        color="error"
                      >
                        Remove
                      </Button>
                    </CardActions>
                  </Card>
                ) : (
                  <Box
                    sx={fileUploadStyles.uploadArea}
                    onClick={() => document.getElementById("cover-image-upload").click()}
                  >
                    <CloudUploadIcon sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
                    <Typography variant="body1" gutterBottom>
                      Click to upload cover image
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Recommended size: 1200x600px
                    </Typography>
                    <input
                      id="cover-image-upload"
                      type="file"
                      accept="image/*"
                      style={{ display: "none" }}
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            handleInputChange("coverImage", reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </Box>
                )}
                
                
                
              </Box>
        
              {/* Additional Images */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                  <Typography variant="subtitle1">
                    Additional Images
                    <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                      Upload more images to showcase your event
                    </Typography>
                  </Typography>
                  <Button
                    startIcon={<CloudUploadIcon />}
                    variant="outlined"
                    onClick={() => document.getElementById("additional-images-upload").click()}
                    size="small"
                  >
                    Add Images
                  </Button>
                  <input
                    id="additional-images-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const files = Array.from(e.target.files);
                      files.forEach((file) => {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setDataForm((prev) => ({
                            ...prev,
                            images: [...prev.images, reader.result],
                          }));
                        };
                        reader.readAsDataURL(file);
                      });
                    }}
                  />
                </Box>
        
                {/* Image Gallery Grid */}
                {dataForm.images.length > 0 ? (
                  <Grid container spacing={2}>
                    {dataForm.images.map((imageUrl, index) => (
                      <Grid item xs={12} sm={6} md={4} key={`image-grid-${index}`}>
                        <Card sx={{ height: "100%" }}>
                          <Box sx={{ position: "relative", paddingTop: "75%" }}>
                            <CardMedia
                              component="img"
                              image={imageUrl}
                              alt={`Event image ${index + 1}`}
                              sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                height: "100%",
                                width: "100%",
                                objectFit: "cover",
                              }}
                            />
                          </Box>
                          <CardActions sx={{ justifyContent: "flex-end", p: 1 }}>
                            <Button
                              size="small"
                              startIcon={<DeleteIcon />}
                              onClick={() => {
                                const updatedImages = [...dataForm.images];
                                updatedImages.splice(index, 1);
                                handleInputChange("images", updatedImages);
                              }}
                              color="error"
                            >
                              Remove
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                ) : (
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 4,
                      textAlign: "center",
                      backgroundColor: "grey.50",
                      borderRadius: 2,
                    }}
                  >
                    <ImageIcon sx={{ fontSize: 48, color: "text.disabled", mb: 2 }} />
                    <Typography variant="body1" color="text.secondary" gutterBottom>
                      No additional images added yet
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Upload images to give attendees a better preview of your event
                    </Typography>
                  </Paper>
                )}
        
        <TextField
              label="Host Company"
              value={dataForm.hostCompany}
              onChange={(e) => handleInputChange("hostCompany", e.target.value)}
              variant="outlined"
              fullWidth
              margin="normal"
              required
            />
            <FormControlLabel
              control={
                <Switch
                  checked={dataForm.isPublic}
                  onChange={(e) =>
                    handleInputChange("isPublic", e.target.checked)
                  }
                  color="primary"
                />
              }
              label="Make event public"
            />
               
              </Box>
        
              
            </Box>
          );
      case 2:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Location & Timing
            </Typography>
            <Grid container spacing={2}>
              
              <Grid item xs={12} md={6}>
                <Location
                  onChange={(loc) => {
                    setDataForm((prev) => ({
                      ...prev,
                      location: {
                        address: loc.address || prev.location?.address || "Cairo, Egypt",
                        latitude: Number(loc.latitude) || 30.0444,
                        longitude: Number(loc.longitude) || 31.2357,
                        city: loc.city || loc.governorate || "Cairo",
                        country: loc.country || "Egypt",
                      },
                      city: loc.city || loc.governorate || "Cairo",
                    }));
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  select
                  label="Recurrence"
                  value={dataForm.isRecurring}
                  onChange={(e) =>
                    handleInputChange("isRecurring", e.target.value)
                  }
                  variant="outlined"
                  fullWidth
                  margin="normal"
                >
                  <MenuItem value="None">One-time</MenuItem>
                  <MenuItem value="Daily">Daily</MenuItem>
                  <MenuItem value="Weekly">Weekly</MenuItem>
                  <MenuItem value="Monthly">Monthly</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Start Date"
                  type="date"
                  value={dataForm.startDate}
                  onChange={(e) =>
                    handleInputChange("startDate", e.target.value)
                  }
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="End Date"
                  type="date"
                  value={dataForm.endDate}
                  onChange={(e) => handleInputChange("endDate", e.target.value)}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="Start Time"
                  type="time"
                  value={dataForm.startTime}
                  onChange={(e) =>
                    handleInputChange("startTime", e.target.value)
                  }
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  label="End Time"
                  type="time"
                  value={dataForm.endTime}
                  onChange={(e) => handleInputChange("endTime", e.target.value)}
                  variant="outlined"
                  fullWidth
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 3:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Tickets & Pricing
            </Typography>
            <TextField
              label="Capacity"
              type="number"
              value={dataForm.capacity}
              onChange={(e) =>
                handleInputChange("capacity", parseInt(e.target.value) || 0)
              }
              variant="outlined"
              fullWidth
              margin="normal"
              InputProps={{
                inputProps: { min: 1 },
              }}
              required
            />
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Ticket Tiers
              </Typography>
              {dataForm.ticketTiers.map((tier, index) => (
                <Box
                  key={`tier-${tier.tierName || index}`}
                  sx={{
                    display: "flex",
                    gap: 2,
                    alignItems: "center",
                    mb: 2,
                    p: 2,
                    border: "1px solid #e0e0e0",
                    borderRadius: 1,
                  }}
                >
                  <TextField
                    label="Tier Name"
                    value={tier.tierName}
                    onChange={(e) =>
                      handleTicketTierChange(index, "tierName", e.target.value)
                    }
                    variant="outlined"
                    sx={{ flex: 2 }}
                  />
                  <TextField
                    label="Price"
                    type="number"
                    value={tier.price}
                    onChange={(e) =>
                      handleTicketTierChange(
                        index,
                        "price",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    variant="outlined"
                    sx={{ flex: 1 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                      inputProps: { min: 0, step: 0.01 },
                    }}
                  />
                  {dataForm.ticketTiers.length > 1 && (
                    <IconButton
                      onClick={() => handleRemoveTicketTier(index)}
                      color="error"
                    >
                      <RemoveIcon />
                    </IconButton>
                  )}
                </Box>
              ))}
              <Button
                startIcon={<AddIcon />}
                onClick={handleAddTicketTier}
                variant="outlined"
                sx={{ mt: 1 }}
              >
                Add Tier
              </Button>
            </Box>
          </Box>
        );

      case 4:
        return (
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom color="primary">
              Review Event Details
            </Typography>
            <Paper elevation={0} sx={{ p: 3, bgcolor: "grey.50" }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Event Name
                  </Typography>
                  <Typography variant="body1">{dataForm.name}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Category
                  </Typography>
                  <Typography variant="body1">{dataForm.category}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Type
                  </Typography>
                  <Typography variant="body1">{dataForm.type}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Date & Time
                  </Typography>
                  <Typography variant="body1">
                    {dataForm.startDate} {dataForm.startTime} -{" "}
                    {dataForm.endDate} {dataForm.endTime}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Location
                  </Typography>
                  <Typography variant="body1">
                    {dataForm.location.address}, {dataForm.city}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Capacity
                  </Typography>
                  <Typography variant="body1">{dataForm.capacity}</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Visibility
                  </Typography>
                  <Typography variant="body1">
                    {dataForm.isPublic ? "Public" : "Private"}
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Ticket Tiers
                  </Typography>
                  {dataForm.ticketTiers.map((tier, index) => (
                    <Typography key={`review-tier-${tier.tierName || index}`} variant="body1">
                      {tier.tierName}: ${tier.price}
                    </Typography>
                  ))}
                </Grid>
              </Grid>
            </Paper>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom align="center" color="primary">
        Create New Event
      </Typography>
      <Typography
        variant="subtitle1"
        gutterBottom
        align="center"
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Fill in the details to create your event in 5 simple steps
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper elevation={2} sx={{ p: 3 }}>
        {renderStepContent(activeStep)}

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>
          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleSend}
              disabled={loading}
              startIcon={loading && <CircularProgress size={20} />}
            >
              {loading ? "Creating..." : "Create Event"}
            </Button>
          ) : (
            <Button variant="contained" onClick={handleNext}>
              Next
            </Button>
          )}
        </Box>
      </Paper>

      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={errorMsg ? "error" : "success"}
          sx={{ width: "100%" }}
        >
          {errorMsg ? `Error: ${errorMsg}` : responseData}
        </Alert>
      </Snackbar>
    </Container>
  );
}

