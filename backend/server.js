require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const express = require("express");
const cors = require("cors");
const app = express();

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not set. Copy .env.example to .env and set it.");
  process.exit(1);
}

app.use(
  cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:3001" })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "University Course Management API" });
});

app.use("/auth", require("./routes/auth-route"));
app.use("/students", require("./routes/student-route"));
app.use("/courses", require("./routes/course-route"));
app.use("/departments", require("./routes/department-route"));
app.use("/teachers", require("./routes/teacher-route"));
app.use("/rooms", require("./routes/room-route"));

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
