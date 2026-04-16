import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./prismaClient.js";
import entriesRouter from "./routes/entries.js";

dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 5001;

app.use(express.json());

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://localhost:3000"
]);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true); // curl/postman
      if (allowedOrigins.has(origin)) return cb(null, true);
      return cb(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    credentials: false
  })
);

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/entries", entriesRouter);

app.use((err, _req, res, _next) => {
  const status = err?.statusCode || err?.status || 500;
  const message =
    status === 500
      ? "Internal server error"
      : err?.message || "Request failed";
  res.status(status).json({ error: message });
});

async function start() {
  try {
    await prisma.$connect();
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`API listening on http://localhost:${port}`);
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error("Failed to start server:", e);
    process.exit(1);
  }
}

start();

