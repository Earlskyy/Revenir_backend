import express from "express";
import dotenv from "dotenv";
import path from "path";
dotenv.config();

import authRoutes from "./routes/auth.routes";
import studentRoutes from "./routes/student.routes";
import reportRoutes from "./routes/report.routes";
import messageRoutes from "./routes/message.routes";
import adminRoutes from "./routes/admin.routes";
import claimRoutes from "./routes/claim.routes";
import profileRoutes from "./routes/profile.routes";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));

// register routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/profile", profileRoutes);
app.use("/avatars", express.static(path.join(__dirname, "../public/avatars")));


app.get("/", (req, res) => res.send("Revenir API"));

export default app;
