import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "dotenv/config";
import { errorHandler } from "./data/assets.js";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import botRouter from "./routes/botRoutes.js";
import fileRouter from "./routes/fileRoutes.js";
import taskRouter from "./routes/taskRoutes.js";
import chatRouter from "./routes/chatRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../client/dist");

const app = express();

app.set("trust proxy", 1);
if (process.env.CLIENT_URL) {
    app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
}
app.use(cookieParser());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRouter);
app.use("/api/bots", botRouter);
app.use("/api/files", fileRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/chat", chatRouter);

if (fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));
    app.use((req, res, next) => {
        if (req.method === "GET" && !req.path.startsWith("/api")) {
            return res.sendFile(path.join(clientDistPath, "index.html"));
        }
        next();
    });
} else {
    app.get("/", (_req, res) => res.send("Server is Live"));
}

app.use(errorHandler);

connectDB();

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
