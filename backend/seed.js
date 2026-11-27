require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");

const User = require("./models/User");
const Student = require("./models/Student");
const Department = require("./models/Department");
const Teacher = require("./models/Teacher");
const Room = require("./models/Room");
const Course = require("./models/Course");
const { Counter } = require("./models/Counter");

const SOURCES = [
  ["users", User],
  ["students", Student],
  ["departments", Department],
  ["teachers", Teacher],
  ["rooms", Room],
  ["courses", Course]
];

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is not set in .env");
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  console.log(`Connected to ${mongoose.connection.name}`);

  const reset = process.argv.includes("--reset");

  for (const [name, Model] of SOURCES) {
    const file = path.join(__dirname, "data", `${name}.json`);
    const docs = JSON.parse(fs.readFileSync(file, "utf8"));

    if (reset) {
      await Model.deleteMany({});
      await Counter.deleteOne({ _id: name });
    }

    for (const doc of docs) {
      await Model.updateOne({ id: doc.id }, { $set: doc }, { upsert: true });
    }

    // Дараагийн шинэ id зөв үргэлжлэхийн тулд тоолуурыг хамгийн их id болгоно
    const maxId = docs.length ? Math.max(...docs.map(d => d.id)) : 0;
    await Counter.updateOne(
      { _id: name },
      { $max: { seq: maxId } },
      { upsert: true }
    );

    console.log(`${name}: ${docs.length} бичлэг орууллаа`);
  }

  await mongoose.disconnect();
  console.log("Seed дууслаа.");
}

main().catch(err => {
  console.error("Seed алдаа:", err.message);
  process.exit(1);
});