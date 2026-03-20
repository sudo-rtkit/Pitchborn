import express from "express";
import cors from "cors";
import helmet from "helmet";
import session from "express-session";
import { authRouter } from "./routes/auth";
import { playerRouter } from "./routes/player";
import { trainingRouter } from "./routes/training";
import { matchRouter } from "./routes/match";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || "pitchborn-dev-secret-change-me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
}));

app.use("/auth", authRouter);
app.use("/player", playerRouter);
app.use("/training", trainingRouter);
app.use("/match", matchRouter);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", version: "0.0.1", scope: "V0-solo-loop" });
});

app.listen(PORT, () => {
  console.log(`[pitchborn] V0 server running on port ${PORT}`);
});

export default app;
