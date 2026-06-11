import mongoose from "mongoose";
import env from "./env.js";
import { logger } from "./logger.js";

export const connectDB = async () => {
  await mongoose.connect(env.MONGO_URL);
  logger.info("mongoose connected");
};
