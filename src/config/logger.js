import env from "./env.js";
import pino from "pino";
 
export const logger = pino({
  level: env.LOGGER_LEVEL,
  transport: {
    target: "pino-pretty",
  },
});
