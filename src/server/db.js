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
    }
  } catch (err) {
    console.error("Error seeding default user:", err.message);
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
    await seedDefaultUser();
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

module.exports = connectDB;
