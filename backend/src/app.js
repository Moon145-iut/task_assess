import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env.js";
import { runMigrations } from "./db/migrate.js";
import { taskRouter } from "./routes/taskRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

export const app = express();
export const ready = runMigrations();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());
app.use(morgan(env.nodeEnv === "test" ? "tiny" : "dev"));

app.get("/api/health", async (req, res, next) => {
  try {
    await ready;
    res.status(200).json({ success: true, data: { status: "ok" } });
  } catch (err) {
    next(err);
  }
});

app.use(async (req, res, next) => {
  try {
    await ready;
    next();
  } catch (err) {
    next(err);
  }
});

app.use("/api/tasks", taskRouter);
app.use(notFound);
app.use(errorHandler);
