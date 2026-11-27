const mongoose = require("mongoose");

// Тоон id (1, 2, 3...) автоматаар нэмэгдүүлэх тоолуур
const counterSchema = new mongoose.Schema({
  _id: String,
  seq: { type: Number, default: 0 }
});

const Counter = mongoose.model("Counter", counterSchema);

async function nextId(name) {
  const c = await Counter.findOneAndUpdate(
    { _id: name },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return c.seq;
}

module.exports = { Counter, nextId };
