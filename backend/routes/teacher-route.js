const express = require("express");
const router = express.Router();
const { load, save, nextId } = require("../utils/store");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");

const valid = b => b.firstName && b.lastName && b.email && b.departmentId !== undefined;
const departmentExists = id => load("departments").some(d => d.id === Number(id));
const REQ_MSG = { message: "firstName, lastName, email and departmentId are required" };
const DEPT_MSG = { message: "departmentId does not match any Department" };
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.get("/", authenticateToken, (req, res) => {
  res.json(load("teachers"));
});

router.get("/:id", authenticateToken, (req, res) => {
  const t = load("teachers").find(t => t.id === Number(req.params.id));
  if (!t) return res.status(404).json({ message: "Teacher not found" });
  res.json(t);
});

// Teacher -> Courses
router.get("/:id/courses", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  if (!load("teachers").some(t => t.id === id))
    return res.status(404).json({ message: "Teacher not found" });
  res.json(load("courses").filter(c => c.teacherId === id));
});

router.post("/", ...adminOnly, (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  if (!departmentExists(req.body.departmentId)) return res.status(400).json(DEPT_MSG);

  const list = load("teachers");
  const teacher = {
    id: nextId(list),
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    departmentId: Number(req.body.departmentId)
  };
  list.push(teacher);
  save("teachers", list);
  res.status(201).json(teacher);
});

router.put("/:id", ...adminOnly, (req, res) => {
  const id = Number(req.params.id);
  const list = load("teachers");
  const i = list.findIndex(t => t.id === id);
  if (i === -1) return res.status(404).json({ message: "Teacher not found" });
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  if (!departmentExists(req.body.departmentId)) return res.status(400).json(DEPT_MSG);

  list[i] = {
    id,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    departmentId: Number(req.body.departmentId)
  };
  save("teachers", list);
  res.json(list[i]);
});

router.patch("/:id", ...adminOnly, (req, res) => {
  const list = load("teachers");
  const t = list.find(t => t.id === Number(req.params.id));
  if (!t) return res.status(404).json({ message: "Teacher not found" });

  if (req.body.departmentId !== undefined) {
    if (!departmentExists(req.body.departmentId)) return res.status(400).json(DEPT_MSG);
    t.departmentId = Number(req.body.departmentId);
  }
  ["firstName", "lastName", "email"].forEach(k => {
    if (req.body[k] !== undefined) t[k] = req.body[k];
  });
  save("teachers", list);
  res.json(t);
});

router.delete("/:id", ...adminOnly, (req, res) => {
  const list = load("teachers");
  const i = list.findIndex(t => t.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: "Teacher not found" });

  list.splice(i, 1);
  save("teachers", list);
  res.status(204).send();
});

module.exports = router;
