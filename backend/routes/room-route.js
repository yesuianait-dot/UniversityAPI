const express = require("express");
const router = express.Router();
const { load, save, nextId } = require("../utils/store");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");

const valid = b => b.code && b.building && b.capacity !== undefined;
const REQ_MSG = { message: "code, building and capacity are required" };
const adminOnly = [authenticateToken, authorizeRoles("admin")];

// GET /rooms, /rooms?building=2, /rooms?minCapacity=40
router.get("/", authenticateToken, (req, res) => {
  let result = load("rooms");

  if (req.query.building)
    result = result.filter(r => String(r.building) === String(req.query.building));
  if (req.query.minCapacity)
    result = result.filter(r => r.capacity >= Number(req.query.minCapacity));

  res.json(result);
});

router.get("/:id", authenticateToken, (req, res) => {
  const r = load("rooms").find(r => r.id === Number(req.params.id));
  if (!r) return res.status(404).json({ message: "Room not found" });
  res.json(r);
});

// Room -> Courses
router.get("/:id/courses", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  if (!load("rooms").some(r => r.id === id))
    return res.status(404).json({ message: "Room not found" });
  res.json(load("courses").filter(c => c.roomId === id));
});

router.post("/", ...adminOnly, (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  const list = load("rooms");
  const room = {
    id: nextId(list),
    code: String(req.body.code),
    building: String(req.body.building),
    capacity: Number(req.body.capacity)
  };
  list.push(room);
  save("rooms", list);
  res.status(201).json(room);
});

router.put("/:id", ...adminOnly, (req, res) => {
  const id = Number(req.params.id);
  const list = load("rooms");
  const i = list.findIndex(r => r.id === id);
  if (i === -1) return res.status(404).json({ message: "Room not found" });
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  list[i] = {
    id,
    code: String(req.body.code),
    building: String(req.body.building),
    capacity: Number(req.body.capacity)
  };
  save("rooms", list);
  res.json(list[i]);
});

router.patch("/:id", ...adminOnly, (req, res) => {
  const list = load("rooms");
  const r = list.find(r => r.id === Number(req.params.id));
  if (!r) return res.status(404).json({ message: "Room not found" });

  if (req.body.code !== undefined) r.code = String(req.body.code);
  if (req.body.building !== undefined) r.building = String(req.body.building);
  if (req.body.capacity !== undefined) r.capacity = Number(req.body.capacity);
  save("rooms", list);
  res.json(r);
});

router.delete("/:id", ...adminOnly, (req, res) => {
  const list = load("rooms");
  const i = list.findIndex(r => r.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: "Room not found" });

  list.splice(i, 1);
  save("rooms", list);
  res.status(204).send();
});

module.exports = router;
