const mongoose = require("mongoose");
const cleanJson = require("./_json");

const courseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  code: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  credits: { type: Number, required: true },
  departmentId: Number,
  teacherId: Number,
  roomId: Number
});

cleanJson(courseSchema);
module.exports = mongoose.model("Course", courseSchema);
