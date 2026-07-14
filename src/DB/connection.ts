import mongoose from "mongoose";
import { DB_URI } from "../config/config.service";


const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(DB_URI);
    mongoose.connection.on("connected", () => {
      console.log(`MongoDB connected`);
    });

    mongoose.connection.on("error", (error) => {
      console.error("MongoDB connection error:", error);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
  }
};
export default connectDB;