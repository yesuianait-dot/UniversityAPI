const express = require("express");
const router = express.Router();
const Room = require("../models/Room");
const Course = require("../models/Course");
const { nextId } = require("../models/Counter");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");
const idParam = require("../utils/idParam");

const valid = b => b.code && b.building && b.capacity !== undefined;
const REQ_MSG = { message: "code, building and capacity are required" };
const NOT_FOUND = { message: "Room not found" };
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.param("id", idParam("Room not found"));

// GET /rooms, /rooms?building=2, /rooms?minCapacity=40
router.get("/", authenticateToken, async (req, res) => {
  const filter = {};
  if (req.query.building) filter.building = String(req.query.building);
  if (req.query.minCapacity) {
    const min = Number(req.query.minCapacity);
    if (!Number.isNaN(min)) filter.capacity = { $gte: min };
  }
  res.json(await Room.find(filter).sort({ id: 1 }));
});

router.get("/:id", authenticateToken, async (req, res) => {
  const r = await Room.findOne({ id: Number(req.params.id) });
  if (!r) return res.status(404).json(NOT_FOUND);
  res.json(r);
});

// Room -> Courses
router.get("/:id/courses", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Room.exists({ id }))) return res.status(404).json(NOT_FOUND);
  res.json(await Course.find({ roomId: id }).sort({ id: 1 }));
});

router.post("/", ...adminOnly, async (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  const room = await Room.create({
    id: await nextId("rooms"),
    code: String(req.body.code),
    building: String(req.body.building),
    capacity: Number(req.body.capacity)
  });
  res.status(201).json(room);
});

router.put("/:id", ...adminOnly, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Room.exists({ id }))) return res.status(404).json(NOT_FOUND);
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  const r = await Room.findOneAndUpdate(
    { id },
    {
      code: String(req.body.code),
      building: String(req.body.building),
      capacity: Number(req.body.capacity)
    },
    { new: true, runValidators: true }
  );
  res.json(r);
});

router.patch("/:id", ...adminOnly, async (req, res) => {
  const update = {};
  if (req.body.code !== undefined) update.code = String(req.body.code);
  if (req.body.building !== undefined) update.building = String(req.body.building);
  if (req.body.capacity !== undefined) update.capacity = Number(req.body.capacity);

  const r = await Room.findOneAndUpdate({ id: Number(req.params.id) }, update, {
    new: true,
    runValidators: true
  });
  if (!r) return res.status(404).json(NOT_FOUND);
  res.json(r);
});

router.delete("/:id", ...adminOnly, async (req, res) => {
  const r = await Room.findOneAndDelete({ id: Number(req.params.id) });
  if (!r) return res.status(404).json(NOT_FOUND);
  res.status(204).send();
});

module.exports = router;
