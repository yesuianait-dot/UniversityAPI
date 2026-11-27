const mongoose = require("mongoose");
const cleanJson = require("./_json");

const studentSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true }
});

cleanJson(studentSchema);
module.exports = mongoose.model("Student", studentSchema);
