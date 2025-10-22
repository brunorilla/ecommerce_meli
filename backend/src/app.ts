import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import productRoutes from "./routes/ProductRoutes";
import { config } from "./config/environment";
import { errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";

export const createApp = () => {
    const app = express();

    // Security middleware
    app.use(helmet());

    // CORS configuration
    const allowedOrigins = config.ALLOWED_ORIGINS.split(",");
    app.use(
        cors({
            origin: (origin, callback) => {
                if (!origin || allowedOrigins.includes(origin)) {
                    callback(null, true);
                } else {
                    callback(new Error("Not allowed by CORS"));
                }
            },
            credentials: true,
        })
    );

    // Compression
    app.use(compression());

    // Rate limiting
    const limiter = rateLimit({
        windowMs: config.RATE_LIMIT_WINDOW_MS,
        max: config.RATE_LIMIT_MAX_REQUESTS,
        message: "Too many requests from this IP, please try again later.",
        standardHeaders: true,
        legacyHeaders: false,
    });
    app.use("/api", limiter);

    // Body parsing
    app.use(express.json({ limit: "10mb" }));
    app.use(express.urlencoded({ extended: true, limit: "10mb" }));

    // Request logging
    app.use(requestLogger);

    // Routes
    app.use("/api", productRoutes);

    // Health check endpoint
    app.get("/health", (req, res) => {
        res.json({
            status: "ok",
            timestamp: new Date().toISOString(),
            environment: config.NODE_ENV
        });
    });

    app.get("/", (req, res) => {
        res.send("API Mercado Libre Challenge funcionando 🚀");
    });

    // 404 handler
    app.use((req, res) => {
        res.status(404).json({
            status: "error",
            statusCode: 404,
            message: "Route not found"
        });
    });

    // Error handling middleware (must be last)
    app.use(errorHandler);

    return app;
};
