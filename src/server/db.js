const mongoose = require("mongoose");

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null, memoryServer: null };
}

async function seedDefaultUser() {
  try {
    const User = require("./Models/user");
    const testEmail = "test@eventy.com";
    const existing = await User.findOne({ email: testEmail });
    if (!existing) {
      const testUser = new User({
        name: "Test User",
        email: testEmail,
        phone: "01012345678",
        password: "Password123",
        isVerified: true,
        role: "admin",
      });
      await testUser.save();
      console.log("👤 Default test user seeded: test@eventy.com / Password123");
      return testUser;
    }
    return existing;
  } catch (err) {
    console.error("Error seeding default user:", err.message);
    return null;
  }
}

async function seedDefaultEvents(organizerUser) {
  try {
    const Event = require("./Models/events");
    const count = await Event.countDocuments();
    if (count > 0) return;

    if (!organizerUser) return;

    const sampleEvents = [
      {
        name: "Tech Summit & AI Cairo 2026",
        description:
          "Join top tech leaders, developers, and AI innovators for two full days of keynotes, hands-on workshops, and networking with cutting-edge startups.",
        category: "Tech",
        type: "Offline",
        isRecurring: "Not Annual",
        coverImage:
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
          "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
        ],
        location: {
          address: "Egypt International Exhibition Center, New Cairo",
          latitude: 30.0152,
          longitude: 31.4298,
          city: "New Cairo",
          country: "Egypt",
        },
        capacity: 500,
        ticketPrice: 150,
        ticketTiers: [
          { tierName: "Standard Pass", price: 150 },
          { tierName: "VIP Pass & Workshop Access", price: 350 },
          { tierName: "Student Free Pass", price: 0 },
        ],
        startDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        startTime: "09:00",
        endTime: "18:00",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
      {
        name: "Cairo Music & Arts Festival",
        description:
          "An unforgettable musical evening under the stars featuring top indie bands, acoustic performances, live art showcases, and diverse food trucks.",
        category: "Music",
        type: "Offline",
        isRecurring: "Yearly",
        coverImage:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80",
        ],
        location: {
          address: "Al-Azhar Park, Islamic Cairo",
          latitude: 30.0409,
          longitude: 31.2653,
          city: "Cairo",
          country: "Egypt",
        },
        capacity: 1000,
        ticketPrice: 200,
        ticketTiers: [
          { tierName: "General Admission", price: 200 },
          { tierName: "Front Row Experience", price: 450 },
        ],
        startDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        startTime: "18:00",
        endTime: "23:30",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
      {
        name: "Alexandria Coastal Marathon & Fitness",
        description:
          "Run along Alexandria's scenic Corniche! 5K, 10K, and 21K half-marathon tracks for all fitness levels with finisher medals and refreshment stations.",
        category: "Sports",
        type: "Offline",
        isRecurring: "Not Annual",
        coverImage:
          "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&q=80",
        ],
        location: {
          address: "Stanley Bridge Corniche, Alexandria",
          latitude: 31.2335,
          longitude: 29.9489,
          city: "Alexandria",
          country: "Egypt",
        },
        capacity: 800,
        ticketPrice: 75,
        ticketTiers: [
          { tierName: "Runner Entry + Kit", price: 75 },
          { tierName: "Supporter & Spectator", price: 0 },
        ],
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        startTime: "06:30",
        endTime: "12:00",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
      {
        name: "Startup Pitch & Investors Gala",
        description:
          "Connect with top VCs, angel investors, and high-growth founders. Pitch sessions, panel discussions on regional scaling, and 1-on-1 deal rooms.",
        category: "Business",
        type: "Offline",
        isRecurring: "Not Annual",
        coverImage:
          "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80",
        ],
        location: {
          address: "The GrEEK Campus, Downtown Cairo",
          latitude: 30.0461,
          longitude: 31.2394,
          city: "Cairo",
          country: "Egypt",
        },
        capacity: 350,
        ticketPrice: 300,
        ticketTiers: [
          { tierName: "Attendee Pass", price: 300 },
          { tierName: "Startup Pitch Slot", price: 600 },
        ],
        startDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        startTime: "10:00",
        endTime: "17:00",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
      {
        name: "Modern Art & Photography Showcase",
        description:
          "A curated contemporary exhibition highlighting emerging Egyptian artists, digital artwork, sculptors, and interactive visual installations.",
        category: "Arts",
        type: "Offline",
        isRecurring: "Not Annual",
        coverImage:
          "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&q=80",
        ],
        location: {
          address: "Zamalek Art Gallery, Cairo",
          latitude: 30.0609,
          longitude: 31.2193,
          city: "Zamalek",
          country: "Egypt",
        },
        capacity: 250,
        ticketPrice: 50,
        ticketTiers: [
          { tierName: "General Ticket", price: 50 },
          { tierName: "VIP Guided Tour", price: 120 },
        ],
        startDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
        startTime: "16:00",
        endTime: "22:00",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
      {
        name: "Future of Web & Cloud Computing Webinar",
        description:
          "A high-impact virtual workshop exploring serverless architectures, Next.js 15, microservices, and modern DevOps for enterprise applications.",
        category: "Tech",
        type: "Online",
        isRecurring: "Not Annual",
        coverImage:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80",
        images: [
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
        ],
        location: {
          address: "Online via Eventy Live Stream",
          latitude: 30.0444,
          longitude: 31.2357,
          city: "Cairo",
          country: "Egypt",
        },
        capacity: 1000,
        ticketPrice: 0,
        ticketTiers: [
          { tierName: "Free Virtual Ticket", price: 0 },
          { tierName: "Certificate of Attendance", price: 60 },
        ],
        startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        startTime: "19:00",
        endTime: "21:30",
        isPublic: true,
        approvalStatus: "approved",
        organizer: organizerUser._id,
      },
    ];

    const created = await Event.insertMany(sampleEvents);
    console.log(`🎉 Seeded ${created.length} default sample events`);

    const createdIds = created.map((e) => e._id);
    await organizerUser.updateOne({
      $addToSet: { myEvents: { $each: createdIds } },
    });
  } catch (err) {
    console.error("Error seeding default events:", err.message);
  }
}

async function getMongoURI() {
  // 1. If explicit env variable is set, use it
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }

  // 2. In production, require MONGODB_URI
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "MONGODB_URI environment variable is required in production"
    );
  }

  // 3. If in-memory server is already running, reuse its URI
  if (cached.memoryServer) {
    return cached.memoryServer.getUri();
  }

  // 4. In development, try default Atlas URI or fall back to In-Memory MongoDB
  const defaultAtlasURI =
    "mongodb+srv://ga138989_db_user:56aFFzaV2gn7ZWkq@cluster0.gkbq9vu.mongodb.net/eventy?retryWrites=true&w=majority";

  try {
    const testConn = await mongoose
      .createConnection(defaultAtlasURI, {
        serverSelectionTimeoutMS: 2000,
      })
      .asPromise();
    await testConn.close();
    return defaultAtlasURI;
  } catch (err) {
    console.warn("⚠️ Remote MongoDB Atlas is unreachable or paused.");
    console.log("🚀 Starting In-Memory MongoDB for local development...");
    try {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      cached.memoryServer = await MongoMemoryServer.create();
      const uri = cached.memoryServer.getUri();
      console.log("✅ In-Memory MongoDB running at:", uri);
      return uri;
    } catch (memErr) {
      console.error("Could not start In-Memory MongoDB:", memErr);
      throw err;
    }
  }
}

async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    // Check if events need seeding even if already connected
    try {
      const User = require("./Models/user");
      const user = await User.findOne({ email: "test@eventy.com" });
      if (user) {
        await seedDefaultEvents(user);
      }
    } catch (_) {}
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      const uri = await getMongoURI();
      const mongooseInstance = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log("✅ Connected to MongoDB");
      return mongooseInstance;
    })();
  }

  try {
    cached.conn = await cached.promise;
    const testUser = await seedDefaultUser();
    if (testUser) {
      await seedDefaultEvents(testUser);
    }
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

module.exports = connectDB;
