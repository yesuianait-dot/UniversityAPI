const express = require("express");
const router = express.Router();
const { load, save, nextId } = require("../utils/store");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");

const valid = b => b.code && b.name && b.credits !== undefined;

// Холбоос болох талбар -> ямар жагсаалтыг заахыг тодорхойлно
const LINKS = { departmentId: "departments", teacherId: "teachers", roomId: "rooms" };
const badLink = b =>
  Object.keys(LINKS).find(
    k => b[k] !== undefined && !load(LINKS[k]).some(x => x.id === Number(b[k]))
  );
const toNums = b => {
  const o = {};
  Object.keys(LINKS).forEach(k => {
    if (b[k] !== undefined) o[k] = Number(b[k]);
  });
  return o;
};
const linkError = b => ({ message: `${badLink(b)} does not match any resource` });

// Бичих эрх: admin, teacher. Устгах: зөвхөн admin
const canWrite = [authenticateToken, authorizeRoles("admin", "teacher")];
const adminOnly = [authenticateToken, authorizeRoles("admin")];

router.get("/", authenticateToken, (req, res) => {
  let r = load("courses");
  if (req.query.credits)
    r = r.filter(c => c.credits === Number(req.query.credits));
  if (req.query.code)
    r = r.filter(c => c.code.toLowerCase() === String(req.query.code).toLowerCase());
  res.json(r);
});

router.get("/:id", authenticateToken, (req, res) => {
  const c = load("courses").find(c => c.id === Number(req.params.id));
  c ? res.json(c) : res.status(404).json({ message: "Course not found" });
});

// Course -> Teacher / Room / Department
const related = (listName, field) => (req, res) => {
  const c = load("courses").find(c => c.id === Number(req.params.id));
  if (!c) return res.status(404).json({ message: "Course not found" });
  const item = load(listName).find(x => x.id === c[field]);
  item
    ? res.json(item)
    : res.status(404).json({ message: "Related resource not found" });
};

router.get("/:id/teacher", authenticateToken, related("teachers", "teacherId"));
router.get("/:id/room", authenticateToken, related("rooms", "roomId"));
router.get("/:id/department", authenticateToken, related("departments", "departmentId"));

router.post("/", ...canWrite, (req, res) => {
  if (!valid(req.body))
    return res.status(400).json({ message: "Required fields missing" });
  if (badLink(req.body)) return res.status(400).json(linkError(req.body));

  const list = load("courses");
  const c = {
    id: nextId(list),
    code: req.body.code,
    name: req.body.name,
    credits: Number(req.body.credits),
    ...toNums(req.body)
  };
  list.push(c);
  save("courses", list);
  res.status(201).json(c);
});

router.put("/:id", ...canWrite, (req, res) => {
  const id = Number(req.params.id);
  const list = load("courses");
  const i = list.findIndex(c => c.id === id);

  if (i < 0) return res.status(404).json({ message: "Course not found" });
  if (!valid(req.body))
    return res.status(400).json({ message: "Required fields missing" });
  if (badLink(req.body)) return res.status(400).json(linkError(req.body));

  list[i] = {
    id,
    code: req.body.code,
    name: req.body.name,
    credits: Number(req.body.credits),
    ...toNums(req.body)
  };
  save("courses", list);
  res.json(list[i]);
});

router.patch("/:id", ...canWrite, (req, res) => {
  const list = load("courses");
  const c = list.find(c => c.id === Number(req.params.id));

  if (!c) return res.status(404).json({ message: "Course not found" });
  if (badLink(req.body)) return res.status(400).json(linkError(req.body));

  ["code", "name"].forEach(k => {
    if (req.body[k] !== undefined) c[k] = req.body[k];
  });
  if (req.body.credits !== undefined) c.credits = Number(req.body.credits);
  Object.assign(c, toNums(req.body));

  save("courses", list);
  res.json(c);
});

router.delete("/:id", ...adminOnly, (req, res) => {
  const list = load("courses");
  const i = list.findIndex(c => c.id === Number(req.params.id));

  if (i < 0) return res.status(404).json({ message: "Course not found" });

  list.splice(i, 1);
  save("courses", list);
  res.status(204).send();
});

module.exports = router;
