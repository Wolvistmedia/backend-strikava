const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUrl = process.env.MONGODB_URL || process.env.MONGO_URL;

    if (!mongoUrl) {
      throw new Error("MONGODB_URL or MONGO_URL is not set in environment variables");
    }

    await mongoose.connect(mongoUrl);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB Error:", error.message || error);
    process.exit(1);
  }
};

module.exports = connectDB;