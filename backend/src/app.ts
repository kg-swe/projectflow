import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

// Security and middleware configuration
app.use(helmet());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json());

// Health check endpoint
app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "ProjectFlow API is running",
    data: {
      status: "healthy",
      timestamp: new Date().toISOString(),
    },
  });
});

export default app;
