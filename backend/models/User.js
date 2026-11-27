const mongoose = require("mongoose");
const cleanJson = require("./_json");

const userSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  username: { type: String, required: true, trim: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["admin", "teacher", "student"], default: "student" }
});

// Том/жижиг үсгийг ялгахгүй давтагдашгүй username
userSchema.index(
  { username: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);

cleanJson(userSchema);
module.exports = mongoose.model("User", userSchema);
