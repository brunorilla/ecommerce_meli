import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "3001", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  api: {
    mercadoLibre: {
      baseUrl: process.env.MELI_API_URL || "https://api.mercadolibre.com",
      siteId: process.env.MELI_SITE_ID || "MLA",
      timeout: parseInt(process.env.MELI_TIMEOUT || "10000", 10),
    },
  },
  author: {
    name: process.env.AUTHOR_NAME || "Bruno",
    lastname: process.env.AUTHOR_LASTNAME || "Rilla Santiago",
  },
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
  },
  search: {
    maxResults: parseInt(process.env.MAX_SEARCH_RESULTS || "10", 10),
  },
} as const;

export type Config = typeof config;
