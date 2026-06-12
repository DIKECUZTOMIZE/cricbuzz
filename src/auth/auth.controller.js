import { app_config } from "../constant/app.constant.js";
import AuthService from "./auth.service.js";
import env from "../config/env.js";

export default class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  async GoogleCallBack(req, res) {
    const { accessToken, refreshToken } = this.authService.CreateUser(req.user);

    res.cookie("accessToken", accessToken, app_config.cookie.accessToken);
    res.cookie("refreshToken", refreshToken, app_config.cookie.refreshToken);

    res.redirect(env.REDIRECT_URL);
  }
}
