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
  RATELIMIT_WINDOWMS: z.coerce.number().default(appConstant.RATELIMIT_WINDOWMS),
  RATELIMIT: z.coerce.number().default(appConstant.RATELIMIT),
});

let parsEnv = envSchema.safeParse(process.env);
// console.log(parsEnv);
if (!parsEnv.success) {
  console.log("check your env");
}

export default parsEnv.data;
