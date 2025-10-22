import { z } from "zod";

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    PORT: z.string().default("5000").transform(Number),
    API_BASE_URL: z.string().url().default("https://api.mercadolibre.com"),
    ALLOWED_ORIGINS: z.string().default("http://localhost:5173"),
    RATE_LIMIT_WINDOW_MS: z.string().default("900000").transform(Number),
    RATE_LIMIT_MAX_REQUESTS: z.string().default("100").transform(Number),
    LOG_LEVEL: z.enum(["error", "warn", "info", "debug"]).default("info"),
    AUTHOR_NAME: z.string().default("Bruno"),
    AUTHOR_LASTNAME: z.string().default("Rilla Santiago"),
});

export type Environment = z.infer<typeof envSchema>;

let cachedEnv: Environment | null = null;

export const getConfig = (): Environment => {
    if (cachedEnv) {
        return cachedEnv;
    }

    const parsed = envSchema.safeParse(process.env);

    if (!parsed.success) {
        console.error("❌ Invalid environment variables:", parsed.error.flatten().fieldErrors);
        throw new Error("Invalid environment variables");
    }

    cachedEnv = parsed.data;
    return cachedEnv;
};

export const config = getConfig();
