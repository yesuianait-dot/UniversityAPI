const express = require("express");
const router = express.Router();
const Teacher = require("../models/Teacher");
const Department = require("../models/Department");
const Course = require("../models/Course");
const { nextId } = require("../models/Counter");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");
const idParam = require("../utils/idParam");

const valid = b => b.firstName && b.lastName && b.email && b.departmentId !== undefined;
const departmentExists = id =>
  Number.isInteger(Number(id)) && Department.exists({ id: Number(id) });
const REQ_MSG = { message: "firstName, lastName, email and departmentId are required" };
const DEPT_MSG = { message: "departmentId does not match any Department" };
const NOT_FOUND = { message: "Teacher not found" };
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.param("id", idParam("Teacher not found"));

router.get("/", authenticateToken, async (req, res) => {
  res.json(await Teacher.find().sort({ id: 1 }));
});

router.get("/:id", authenticateToken, async (req, res) => {
  const t = await Teacher.findOne({ id: Number(req.params.id) });
  if (!t) return res.status(404).json(NOT_FOUND);
  res.json(t);
});

// Teacher -> Courses
router.get("/:id/courses", authenticateToken, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Teacher.exists({ id }))) return res.status(404).json(NOT_FOUND);
  res.json(await Course.find({ teacherId: id }).sort({ id: 1 }));
});

router.post("/", ...adminOnly, async (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  if (!(await departmentExists(req.body.departmentId)))
    return res.status(400).json(DEPT_MSG);

  const teacher = await Teacher.create({
    id: await nextId("teachers"),
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    departmentId: Number(req.body.departmentId)
  });
  res.status(201).json(teacher);
});

router.put("/:id", ...adminOnly, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Teacher.exists({ id }))) return res.status(404).json(NOT_FOUND);
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  if (!(await departmentExists(req.body.departmentId)))
    return res.status(400).json(DEPT_MSG);

  const t = await Teacher.findOneAndUpdate(
    { id },
    {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      departmentId: Number(req.body.departmentId)
    },
    { new: true, runValidators: true }
  );
  res.json(t);
});

router.patch("/:id", ...adminOnly, async (req, res) => {
  const id = Number(req.params.id);
  if (!(await Teacher.exists({ id }))) return res.status(404).json(NOT_FOUND);

  const update = {};
  if (req.body.departmentId !== undefined) {
    if (!(await departmentExists(req.body.departmentId)))
      return res.status(400).json(DEPT_MSG);
    update.departmentId = Number(req.body.departmentId);
  }
  ["firstName", "lastName", "email"].forEach(k => {
    if (req.body[k] !== undefined) update[k] = req.body[k];
  });

  const t = await Teacher.findOneAndUpdate({ id }, update, {
    new: true,
    runValidators: true
  });
  res.json(t);
});

router.delete("/:id", ...adminOnly, async (req, res) => {
  const t = await Teacher.findOneAndDelete({ id: Number(req.params.id) });
  if (!t) return res.status(404).json(NOT_FOUND);
  res.status(204).send();
});

module.exports = router;
