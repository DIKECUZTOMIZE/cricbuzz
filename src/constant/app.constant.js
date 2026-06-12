export default {
  PORT: 8000,
  MONGO_URL: "mongodb://localhost:27017",
  LOGGER_LEVEL: "info",
  NODE_ENV: "development",
  RATELIMIT_WINDOW_MS: 15 * 60 * 1000,
  RATELIMIT: 100,
};

export const app_config = {
  jwt: {
    accessToken: { expiresIn: "1H" },
    refreshToken: { expiresIn: "30D" },
  },

  cookie: {
    accessToken: {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    },
    refreshToken: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    },
  },
};
