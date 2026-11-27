const express = require("express");
const router = express.Router();
const { load, save, nextId } = require("../utils/store");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");

const valid = b => b.code && b.name;
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.get("/", authenticateToken, (req, res) => {
  res.json(load("departments"));
});

router.get("/:id", authenticateToken, (req, res) => {
  const d = load("departments").find(d => d.id === Number(req.params.id));
  if (!d) return res.status(404).json({ message: "Department not found" });
  res.json(d);
});

// Department -> Teachers
router.get("/:id/teachers", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  if (!load("departments").some(d => d.id === id))
    return res.status(404).json({ message: "Department not found" });
  res.json(load("teachers").filter(t => t.departmentId === id));
});

// Department -> Courses
router.get("/:id/courses", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  if (!load("departments").some(d => d.id === id))
    return res.status(404).json({ message: "Department not found" });
  res.json(load("courses").filter(c => c.departmentId === id));
});

router.post("/", ...adminOnly, (req, res) => {
  if (!valid(req.body))
    return res.status(400).json({ message: "code and name are required" });

  const list = load("departments");
  const department = { id: nextId(list), code: req.body.code, name: req.body.name };
  list.push(department);
  save("departments", list);
  res.status(201).json(department);
});

router.put("/:id", ...adminOnly, (req, res) => {
  const id = Number(req.params.id);
  const list = load("departments");
  const i = list.findIndex(d => d.id === id);
  if (i === -1) return res.status(404).json({ message: "Department not found" });
  if (!valid(req.body))
    return res.status(400).json({ message: "code and name are required" });

  list[i] = { id, code: req.body.code, name: req.body.name };
  save("departments", list);
  res.json(list[i]);
});

router.patch("/:id", ...adminOnly, (req, res) => {
  const list = load("departments");
  const d = list.find(d => d.id === Number(req.params.id));
  if (!d) return res.status(404).json({ message: "Department not found" });

  if (req.body.code !== undefined) d.code = req.body.code;
  if (req.body.name !== undefined) d.name = req.body.name;
  save("departments", list);
  res.json(d);
});

router.delete("/:id", ...adminOnly, (req, res) => {
  const list = load("departments");
  const i = list.findIndex(d => d.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ message: "Department not found" });

  list.splice(i, 1);
  save("departments", list);
  res.status(204).send();
});

module.exports = router;
