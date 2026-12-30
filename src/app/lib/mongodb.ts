import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

if (!MONGODB_URI) {
  console.log("URI not found");
}

const connectMongoDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "db",
    });
    console.log("Connected to MongoDB.");
  } catch (error) {
    throw new Error("Failed to connect to MongoDB");
  }
};

export default connectMongoDB;
