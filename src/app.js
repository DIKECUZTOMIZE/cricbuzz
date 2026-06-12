import express from "express";
import morgan from "morgan";
import env from "./config/env.js";
import securityMiddleware from "./middleware/security.middleware.js";
import googleOAuthMiddleware from "./middleware/googleOAuth.middleware.js";
import authRouter from "./auth/auth.routes.js";
import errorHandler from "./middleware/errorHandler.middleware.js";

export default function createApp() {
  const app = express();

  if (env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  securityMiddleware(app);
  googleOAuthMiddleware(app);
  app.use("/api/auth", authRouter);
  app.use(errorHandler);

  return app;
}
