import helmet from "helmet"; //sucre side not other request
import hpp from "hpp"; // cyber security attack
import compression from "compression"; //
import cors from "cors";
import rateLimit from "express-rate-limit";
import express from "express";
import env from "../config/env.js";
export default function securityMiddleware(app) {
  // middleware
  app.use(helmet());

  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((origin) => origin.trim()),
      credentials: true,
    }),
  );

  // wk particular ip se 15 min 100 req allow hoo
  app.use(
    rateLimit({
      windowMs: env.RATELIMIT_WINDOWMS,
      limit: env.RATELIMIT,
      legacyHeaders: true,
      message: "too many request try again after few minutes",
    }),
  );

  app.use(hpp());
  app.use(compression());
  // kitne data frt se pas kar sakti hei backend tak data
  app.use(express.json({ limit: "3mb" }));
  app.use(express.urlencoded({ extended: true, limit: "3mb" }));
}
