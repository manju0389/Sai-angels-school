
import "dotenv/config";

import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import path from "path";
import session from "express-session";
import MongoStore from "connect-mongo";
import { fileURLToPath } from "url";

// School API routes
import achievementRoutes from "./routes/achievementRoutes.js";
import workinghoursRoutes from "./routes/workinghoursRoutes.js";
import videogalleryRoutes from "./routes/videogalleryRoutes.js";
import founderRoutes from "./routes/founderRoutes.js";
import principalRoutes from "./routes/principalRoutes.js";
import administrationRoutes from "./routes/administrationRoutes.js";
import photogalleryRoutes from "./routes/photogalleryRoutes.js";
import cbseDocumentRoutes from "./routes/cbseDocumentRoutes.js";
import HomeRoutes from "./routes/HomeRoutes.js";

// Authentication
import authRoutes from "./routes/authRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Render proxy
app.set("trust proxy", 1);

// Environment validation
if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing");
}

// Allowed frontend domains
const allowedOrigins = [
  "http://localhost:3000",
  "https://sai-angels-school-frontend.onrender.com",
  "https://www.saiangelsinstitutions.com",
  "https://saiangelsinstitutions.com",
];

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (e.g. server-to-server)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("Blocked CORS origin:", origin);
      return callback(null, false);
    },
    credentials: true,
    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
    optionsSuccessStatus: 204,
  })
);

// Request body parsing
app.use(express.json({ limit: "20kb" }));

// MongoDB session configuration
app.use(
  session({
    name: "sa_admin_session",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "admin_sessions",
      ttl: 60 * 60 * 8,
    }),

    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 8,
      path: "/",
    },
  })
);

// Uploaded images
app.use(
  "/uploads",
  express.static(path.join(__dirname, "../uploads"))
);

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Sai Angels School API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Backend API is working",
  });
});

// Authentication API
app.use("/api/auth", authRoutes);

// School APIs
app.use("/api/achievements", achievementRoutes);

app.use("/api/home", HomeRoutes);

app.use(
  "/api/admission/working-hours",
  workinghoursRoutes
);

app.use(
  "/api/gallery/video-gallery",
  videogalleryRoutes
);

app.use(
  "/api/about-us/our-founder",
  founderRoutes
);

app.use(
  "/api/about-us/principal-speaks",
  principalRoutes
);

app.use(
  "/api/about-us/administration",
  administrationRoutes
);

app.use(
  "/api/admin/PhotoGallery",
  photogalleryRoutes
);

app.use(
  "/api/cbse-documents",
  cbseDocumentRoutes
);

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Sai Angels School Backend");
    console.log(`Server running on port ${PORT}`);
    console.log("MongoDB connected");
    console.log("CORS configured for:");
    allowedOrigins.forEach((origin) => console.log(origin));
    console.log("--------------------------------");
  });
}

startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});
