import env from "./config/env.js";
import createApp from "./app.js";
import { logger } from "./config/logger.js";
import { connectDB } from "./config/database.js";

const app = createApp();
function startServer() {
  connectDB()
    .then(() => {
      app.listen(env.PORT, () => {
        logger.info({ port: env.PORT }, "server running");
      });
    })
    .catch((err) => {
      logger.error({ error: err }, "error while running server");
    });
}

startServer();
