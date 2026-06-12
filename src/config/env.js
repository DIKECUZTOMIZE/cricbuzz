import z from "zod";
import dotenv from "dotenv";
import appConstant from "../constant/app.constant.js";
dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(appConstant.PORT),
  MONGO_URL: z.string().default(appConstant.MONGO_URL),
  NODE_ENV: z.string().default(appConstant.NODE_ENV),
  LOGGER_LEVEL: z.string().default(appConstant.LOGGER_LEVEL),
  CORS_ORIGIN: z.string(),
  RATELIMIT_WINDOW_MS: z.coerce
    .number()
    .default(appConstant.RATELIMIT_WINDOW_MS),
  RATELIMIT: z.coerce.number().default(appConstant.RATELIMIT),

  GOOGLE_CLIENT_ID: z.string(),
  GOOGLE_CLIENT_SECRET: z.string(),
  GOOGLE_URL_CALLBACK: z.string(),

  REFRESH_TOKEN_SECRET_KEY: z.string(),
  ACCESS_TOKEN_SECRET_KEY: z.string(),

  REDIRECT_URL: z.string(),
});

let parsEnv = envSchema.safeParse(process.env);
// console.log(parsEnv);
if (!parsEnv.success) {
  console.log("check your env");
}

export default parsEnv.data;
