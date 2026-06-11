import express from "express";
import morgan from "morgan";
import env from "./config/env.js";
import securityMiddleware from "./middleware/security.middleware.js";

export default function createApp() {
  const app = express();

  if (env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  securityMiddleware(app);

  app.get("/health", (req, res) => {
    res.json({
      message: "healthy",
    });
  });

  return app;
}
