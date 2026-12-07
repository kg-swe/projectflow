import "dotenv/config";
import app from "./app.js";
import { prisma, testDatabaseConnection } from "./config/database.js";

const PORT = process.env.PORT || 5000;

async function startServer(): Promise<void> {
  try {
    await testDatabaseConnection();

    const server = app.listen(PORT, () => {
      console.log(`ProjectFlow API running on port ${PORT}`);
    });

    const shutdown = async (): Promise<void> => {
      console.log("Shutting down ProjectFlow API...");

      server.close(async () => {
        await prisma.$disconnect();
        console.log("Database connection closed.");
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("Failed to start ProjectFlow API:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

void startServer();
