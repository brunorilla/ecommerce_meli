import express, { Application, Request, Response } from "express";
import cors from "cors";
import productRoutes from "./routes/ProductRoutes";
import { errorHandler } from "./middleware/errorHandler";
import { requestLogger } from "./middleware/requestLogger";
import { config } from "./config";

const createApp = (): Application => {
  const app = express();

  app.use(cors({ origin: config.cors.origin }));
  app.use(express.json());
  app.use(requestLogger);

  app.use("/api", productRoutes);

  app.get("/", (_req: Request, res: Response) => {
    res.json({
      status: "ok",
      message: "API Mercado Libre Challenge",
      version: "1.0.0",
    });
  });

  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  app.use(errorHandler);

  return app;
};

const app = createApp();

app.listen(config.port, () => {
  console.log(`Servidor corriendo en http://localhost:${config.port}`);
  console.log(`Entorno: ${config.nodeEnv}`);
});

export { createApp };
export default app;