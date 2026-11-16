const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const eventRoutes = require("./Routes/event");
const userRoutes = require("./Routes/user");
const contactRoutes = require("./Routes/contact");

const app = express();

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("DB connection error:", err);
    res.status(500).json({
      error:
        "فشل الاتصال بقاعدة البيانات (MongoDB). تأكد من صحة MONGODB_URI في .env.local أو تشغيل الـ Cluster على MongoDB Atlas.",
      details: err.message,
    });
  }
});

app.use(express.json());
app.use(cors());

// Mount routes for both with and without /api prefix
app.use("/api/eventy/events", eventRoutes);
app.use("/api/eventy/users", userRoutes);
app.use("/api/eventy/contact", contactRoutes);

app.use("/eventy/events", eventRoutes);
app.use("/eventy/users", userRoutes);
app.use("/eventy/contact", contactRoutes);

module.exports = app;
