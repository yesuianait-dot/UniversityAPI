const express = require("express");
const router = express.Router();
const Department = require("../models/Department");
const Teacher = require("../models/Teacher");
const Course = require("../models/Course");
const { nextId } = require("../models/Counter");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");
const idParam = require("../utils/idParam");

const valid = b => b.code && b.name;
const adminOnly = [authenticateToken, authorizeRoles("admin")];
const NOT_FOUND = { message: "Department not found" };
const REQ_MSG = { message: "code and name are required" };

router.param("id", idParam("Department not found"));

router.get("/", authenticateToken, async (req, res) => {
  res.json(await Department.find().sort({ id: 1 }));
});

router.get("/:id", authenticateToken, async (req, res) => {
  const d = await Department.findOne({ id: Number(req.params.id) });
  if (!d) return res.status(404).json(NOT_FOUND);
  res.json(d);
});

// Department -> Teachers
router.get("/:id/teachers", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Department.exists({ id }))) return res.status(404).json(NOT_FOUND);
  res.json(await Teacher.find({ departmentId: id }).sort({ id: 1 }));
});

// Department -> Courses
router.get("/:id/courses", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Department.exists({ id }))) return res.status(404).json(NOT_FOUND);
  res.json(await Course.find({ departmentId: id }).sort({ id: 1 }));
});

router.post("/", ...adminOnly, async (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  const department = await Department.create({
    id: await nextId("departments"),
    code: req.body.code,
    name: req.body.name
  });
  res.status(201).json(department);
});

router.put("/:id", ...adminOnly, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Department.exists({ id }))) return res.status(404).json(NOT_FOUND);
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);

  const d = await Department.findOneAndUpdate(
    { id },
    { code: req.body.code, name: req.body.name },
    { new: true, runValidators: true }
  );
  res.json(d);
});

router.patch("/:id", ...adminOnly, async (req, res) => {
  const update = {};
  if (req.body.code !== undefined) update.code = req.body.code;
  if (req.body.name !== undefined) update.name = req.body.name;

  const d = await Department.findOneAndUpdate(
    { id: Number(req.params.id) },
    update,
    { new: true, runValidators: true }
  );
  if (!d) return res.status(404).json(NOT_FOUND);
  res.json(d);
});

router.delete("/:id", ...adminOnly, async (req, res) => {
  const d = await Department.findOneAndDelete({ id: Number(req.params.id) });
  if (!d) return res.status(404).json(NOT_FOUND);
  res.status(204).send();
});

module.exports = router;
