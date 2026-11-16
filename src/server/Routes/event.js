const express = require("express");
const router = express.Router();
const eventController = require("../Controllers/eventController");
const authenticate = require("../middlewares/auth");

// ===== Create Event =====
router.post("/", authenticate, eventController.createEvent);

// ===== Static GET routes (Must precede parameterized /:id) =====
router.get("/", eventController.getAllEvents);
router.get("/public/all", eventController.getPublicEvents);
router.get("/private/all", authenticate, eventController.getPrivateEvents);
router.get("/provided/events", eventController.getProvidedEvents);
router.get("/joined/events", authenticate, eventController.getUserJoinedEvents);

// ===== Payment Integration =====
router.post("/pay", authenticate, eventController.payForEvent);
router.post("/pay/callback", eventController.paymobCallback);

// ===== Parameterized Routes (/:id) =====
router.get("/:id", eventController.getEventById);
router.patch("/:id/approval", authenticate, eventController.approveEvent);
router.put("/:id", authenticate, eventController.updateEvent);
router.delete("/:id", authenticate, eventController.deleteEvent);
router.post("/:id/join", authenticate, eventController.joinEvent);
router.patch("/:id/checkin", authenticate, eventController.checkIn);
router.post("/:id/rate", authenticate, eventController.rateEvent);

module.exports = router;
