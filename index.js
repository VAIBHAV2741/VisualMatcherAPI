import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/db.js";
import session from "express-session";
import MongoStore from "connect-mongo";
import router from "./src/routes/index.js";

dotenv.config();
const app = express();

// Parse JSON
app.use(express.json());

// ✅ CORS FIX
app.use(
  cors({
    origin: process.env.FRONTEND_URI || "http://localhost:5173", // fallback for dev
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ✅ SESSION FIX
app.use(
  session({
    secret: process.env.JWT_SECRET, // use JWT_SECRET instead of SECRET
    saveUninitialized: true,
    resave: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      touchAfter: 24 * 3600,
    }),
  })
);

// Routes
app.use("/api", router);

// Start server
db().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
  });
});
