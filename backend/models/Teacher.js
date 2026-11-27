const mongoose = require("mongoose");
const cleanJson = require("./_json");

const teacherSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  departmentId: { type: Number, required: true }
});

cleanJson(teacherSchema);
module.exports = mongoose.model("Teacher", teacherSchema);
