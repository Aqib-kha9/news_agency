import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { listArticles, getArticle, listTopics, searchArticles_ } from "./routes/articles";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Articles API
  app.get("/api/articles", listArticles);
  app.get("/api/articles/:id", getArticle);
  app.get("/api/topics", listTopics);
  app.get("/api/search", searchArticles_);

  return app;
}
