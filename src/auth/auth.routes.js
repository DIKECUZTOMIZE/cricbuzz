import express from "express";
import AuthController from "./auth.controller.js";
import passport from "passport";

const router = express.Router();

const authController = new AuthController();

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile,email"],
    prompt: "selected account",
  }),
);
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  authController.GoogleCallBack.bind(authController),
);
export default router;
