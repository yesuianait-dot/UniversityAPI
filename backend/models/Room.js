const mongoose = require("mongoose");
const cleanJson = require("./_json");

const roomSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  code: { type: String, required: true, trim: true },
  building: { type: String, required: true, trim: true },
  capacity: { type: Number, required: true }
});

cleanJson(roomSchema);
module.exports = mongoose.model("Room", roomSchema);
