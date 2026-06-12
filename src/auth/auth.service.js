import jwt from "jsonwebtoken";
import UserRepo from "../repository/user.repository.js";
import env from "../config/env.js";
import { app_config } from "../constant/app.constant.js";

export default class AuthService {
  constructor() {
    this.userRepo = new UserRepo();
  }

  async CreateUser(user) {
    const isUserPresent = await this.userRepo.findByEmail(user.email[0].value);

    let result = isUserPresent;

    if (!isUserPresent) {
      const _user = await this.userRepo.create({
        email: user.email[0].value,
        picture: user.photo[0].value,
        name: user.displayName,
      });
      result = _user;
    }

    const data = {
      _id: result._id,
      email: user.email[0].value,
      picture: user.photo[0].value,
      name: user.displayName,
    };

    const refreshToken = jwt.sign(
      data,
      env.REFRESH_TOKEN_SECRET_KEY,
      app_config.jwt.refreshToken,
    );
    const accessToken = jwt.sign(
      data,
      env.ACCESS_TOKEN_SECRET_KEY,
      app_config.jwt.accessToken,
    );

    return {
      accessToken,
      refreshToken,
    };
  }
}
