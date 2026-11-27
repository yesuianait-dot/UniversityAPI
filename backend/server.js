require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});

const path = require("path");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const logger = require("./middleware/logger");
const { errorHandler } = require("./middleware/errorHandler");
const connectDB = require("./db");

const app = express();

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not set. Copy .env.example to .env and set it.");
  process.exit(1);
}

// ---------- 1. CORS (route-уудаас өмнө) ----------
// FRONTEND_ORIGIN-д таслалаар тусгаарлан хэд хэдэн origin бичиж болно.
// Frontend (Next.js) нь 3001 порт дээр ажилладаг (package.json: next dev --port 3001).
const allowedOrigins = (
  process.env.FRONTEND_ORIGIN || "http://localhost:3001,http://127.0.0.1:3001"
)
  .split(",")
  .map(o => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// ---------- 2. Body parser ----------
app.use(express.json());

// ---------- 3. Logging ----------
app.use(logger);

// ---------- 4. Routes ----------
app.get("/", (req, res) => {
  res.json({ message: "University Course Management API" });
});

app.use("/auth", require("./routes/auth-route"));
app.use("/students", require("./routes/student-route"));
app.use("/courses", require("./routes/course-route"));
app.use("/departments", require("./routes/department-route"));
app.use("/teachers", require("./routes/teacher-route"));
app.use("/rooms", require("./routes/room-route"));

// Swagger UI: http://localhost:<PORT>/api-docs
const swaggerDocument = YAML.load(path.join(__dirname, "swagger", "openapi.yaml"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Error handler-ийг турших demo route (production-д идэвхгүй)
if (process.env.NODE_ENV !== "production") {
  app.get("/demo-error", (req, res, next) => {
    const error = new Error("Жишээ серверийн алдаа");
    error.statusCode = 500;
    next(error);
  });
}

// ---------- 5. 404 (error handler-оос өмнө) ----------
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// ---------- 6. Error handler (хамгийн сүүлд) ----------
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// DB-д холбогдсоны дараа сервер эхлүүлнэ
connectDB().then(() => {
  // Express 5: app.listen-ий callback нь listen амжилтгүй болсон үед алдааг
  // (жишээ нь EADDRINUSE) эхний аргумент болгон дамжуулдаг.
  const server = app.listen(PORT, err => {
    if (err) {
      if (err.code === "EADDRINUSE") {
        console.error(`\n[ERROR] Port ${PORT} аль хэдийн ашиглагдаж байна.`);
        console.error("  Олох:     netstat -ano | findstr :" + PORT);
        console.error("  Зогсоох:  taskkill /PID <PID> /F\n");
      } else {
        console.error("Server эхлүүлэхэд алдаа гарлаа:", err);
      }
      process.exit(1);
    }

    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Swagger UI:      http://localhost:${PORT}/api-docs`);
  });

  // Graceful shutdown (Ctrl+C)
  process.on("SIGINT", () => server.close(() => process.exit(0)));
});
