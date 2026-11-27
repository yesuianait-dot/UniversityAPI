const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const Department = require("../models/Department");
const Teacher = require("../models/Teacher");
const Room = require("../models/Room");
const { nextId } = require("../models/Counter");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");
const idParam = require("../utils/idParam");

const NOT_FOUND = { message: "Course not found" };
const REQ_MSG = { message: "Required fields missing" };
const valid = b => b.code && b.name && b.credits !== undefined;

// Холбоос болох талбар -> ямар model-ийг заахыг тодорхойлно
const LINKS = { departmentId: Department, teacherId: Teacher, roomId: Room };

// Холбоос буруу бол тухайн талбарын нэрийг буцаана, зөв бол null
const badLink = async b => {
  for (const k of Object.keys(LINKS)) {
    if (b[k] === undefined) continue;
    const n = Number(b[k]);
    if (!Number.isInteger(n) || !(await LINKS[k].exists({ id: n }))) return k;
  }
  return null;
};
const linkError = field => ({ message: `${field} does not match any resource` });

const toNums = b => {
  const o = {};
  Object.keys(LINKS).forEach(k => {
    if (b[k] !== undefined) o[k] = Number(b[k]);
  });
  return o;
};

// Бичих эрх: admin, teacher. Устгах: зөвхөн admin
const canWrite = [authenticateToken, authorizeRoles("admin", "teacher")];
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.param("id", idParam("Course not found"));

router.get("/", authenticateToken, async (req, res) => {
  const filter = {};
  if (req.query.credits) {
    const credits = Number(req.query.credits);
    if (!Number.isNaN(credits)) filter.credits = credits;
  }
  if (req.query.code) {
    filter.code = String(req.query.code);
  }

  res.json(
    await Course.find(filter)
      .collation({ locale: "en", strength: 2 }) // code-ийг том/жижиг үсэг ялгахгүй
      .sort({ id: 1 })
  );
});

router.get("/:id", authenticateToken, async (req, res) => {
  const c = await Course.findOne({ id: Number(req.params.id) });
  if (!c) return res.status(404).json(NOT_FOUND);
  res.json(c);
});

// Course -> Teacher / Room / Department
const related = (Model, field) => async (req, res) => {
  const c = await Course.findOne({ id: Number(req.params.id) });
  if (!c) return res.status(404).json(NOT_FOUND);

  const item = c[field] === undefined ? null : await Model.findOne({ id: c[field] });
  item
    ? res.json(item)
    : res.status(404).json({ message: "Related resource not found" });
};

router.get("/:id/teacher", authenticateToken, related(Teacher, "teacherId"));
router.get("/:id/room", authenticateToken, related(Room, "roomId"));
router.get("/:id/department", authenticateToken, related(Department, "departmentId"));

router.post("/", ...canWrite, async (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  const bad = await badLink(req.body);
  if (bad) return res.status(400).json(linkError(bad));

  const c = await Course.create({
    id: await nextId("courses"),
    code: req.body.code,
    name: req.body.name,
    credits: Number(req.body.credits),
    ...toNums(req.body)
  });
  res.status(201).json(c);
});

router.put("/:id", ...canWrite, async (req, res) => {
  const id = Number(req.params.id);

  if (!(await Course.exists({ id }))) return res.status(404).json(NOT_FOUND);
  if (!valid(req.body)) return res.status(400).json(REQ_MSG);
  const bad = await badLink(req.body);
  if (bad) return res.status(400).json(linkError(bad));

  // PUT = бүтнээр солих: body-д байхгүй холбоосыг устгана
  const links = toNums(req.body);
  const unset = {};
  Object.keys(LINKS).forEach(k => {
    if (links[k] === undefined) unset[k] = "";
  });

  const update = {
    $set: {
      code: req.body.code,
      name: req.body.name,
      credits: Number(req.body.credits),
      ...links
    }
  };
  if (Object.keys(unset).length) update.$unset = unset;

  const c = await Course.findOneAndUpdate({ id }, update, {
    new: true,
    runValidators: true
  });
  res.json(c);
});

router.patch("/:id", ...canWrite, async (req, res) => {
  const id = Number(req.params.id);

  if (!(await Course.exists({ id }))) return res.status(404).json(NOT_FOUND);
  const bad = await badLink(req.body);
  if (bad) return res.status(400).json(linkError(bad));

  const update = {};
  ["code", "name"].forEach(k => {
    if (req.body[k] !== undefined) update[k] = req.body[k];
  });
  if (req.body.credits !== undefined) update.credits = Number(req.body.credits);
  Object.assign(update, toNums(req.body));

  const c = await Course.findOneAndUpdate({ id }, update, {
    new: true,
    runValidators: true
  });
  res.json(c);
});

router.delete("/:id", ...adminOnly, async (req, res) => {
  const c = await Course.findOneAndDelete({ id: Number(req.params.id) });
  if (!c) return res.status(404).json(NOT_FOUND);
  res.status(204).send();
});

module.exports = router;
