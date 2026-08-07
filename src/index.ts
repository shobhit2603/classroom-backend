import AgentAPI from "apminsight";
AgentAPI.config();

import "dotenv/config";

import cors from "cors";
import express from "express";

import subjectsRouter from "./routes/subjects";
import securityMiddleware from "./middleware/security";

import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";

const app = express();
const PORT = 8000;

const requiredEnvVars = [
  "FRONTEND_URL",
  "BETTER_AUTH_URL",
  "BETTER_AUTH_SECRET",
];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`${envVar} is not defined in the environment`);
  }
}

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use(securityMiddleware);

app.use("/api/subjects", subjectsRouter);

app.get("/", (req, res) => {
  res.send("Hello, welcome to the Classroom API!");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
