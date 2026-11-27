const mongoose = require("mongoose");
const cleanJson = require("./_json");

const departmentSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  code: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true }
});

cleanJson(departmentSchema);
module.exports = mongoose.model("Department", departmentSchema);
