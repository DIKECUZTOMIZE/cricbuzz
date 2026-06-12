import jwt from "jsonwebtoken";
import env from "../config/env.js";
import UnAuthorize from "../shared/error/unAuthorize.js";

export default authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    const payload = jwt.verify(token, env.ACCESS_TOKEN_SECRET_KEY);
    console.log(payload);
    req.user = payload;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      console.log("Token expired at:", error.expiredAt);
    }
    throw new UnAuthorize("token  Note Found");
  }
};
