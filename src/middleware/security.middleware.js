import helmet from "helmet"; //sucre side not other request
import hpp from "hpp"; // cyber security attack
import compression from "compression"; //
import cors from "cors";
import rateLimit from "express-rate-limit";
import express from "express";
import env from "../config/env.js";
import cookieParser from "cookie-parser";
export default function securityMiddleware(app) {
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
      credentials: true,
    }),
  );

  app.use(
    rateLimit({
      windowMs: env.RATELIMIT_WINDOW_MS,
      limit: env.RATELIMIT,
      legacyHeaders: true,
      message: "too many request try again after few minutes",
    }),
  );
  app.use(helmet());
  app.use(cookieParser());
  app.use(hpp());
  app.use(compression());
  app.use(express.json({ limit: "3mb" }));
  app.use(express.urlencoded({ extended: true, limit: "3mb" }));
}
