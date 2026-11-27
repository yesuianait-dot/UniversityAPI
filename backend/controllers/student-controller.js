const Student = require("../models/Student");
const { nextId } = require("../models/Counter");

const valid = b => b.firstName && b.lastName && b.email;
const NOT_FOUND = { message: "Оюутан олдсонгүй" };
const REQUIRED = { message: "firstName, lastName and email are required" };

const escapeRegex = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getAllStudents = async (req, res) => {
  const filter = {};
  if (req.query.search) {
    filter.firstName = { $regex: escapeRegex(req.query.search), $options: "i" };
  }
  res.json(await Student.find(filter).sort({ id: 1 }));
};

const getStudentById = async (req, res) => {
  const student = await Student.findOne({ id: Number(req.params.id) });
  if (!student) return res.status(404).json(NOT_FOUND);
  res.json(student);
};

const createStudent = async (req, res) => {
  if (!valid(req.body)) return res.status(400).json(REQUIRED);

  const student = await Student.create({
    id: await nextId("students"),
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email
  });

  res.status(201).json(student);
};

const updateStudent = async (req, res) => {
  const id = Number(req.params.id);

  if (!(await Student.exists({ id }))) return res.status(404).json(NOT_FOUND);
  if (!valid(req.body)) return res.status(400).json(REQUIRED);

  const student = await Student.findOneAndUpdate(
    { id },
    {
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email
    },
    { new: true, runValidators: true }
  );

  res.json({
    message: "Оюутны мэдээлэл амжилттай засварлагдлаа",
    student
  });
};

const patchStudent = async (req, res) => {
  const update = {};
  ["firstName", "lastName", "email"].forEach(k => {
    if (req.body[k] !== undefined) update[k] = req.body[k];
  });

  const student = await Student.findOneAndUpdate(
    { id: Number(req.params.id) },
    update,
    { new: true, runValidators: true }
  );
  if (!student) return res.status(404).json(NOT_FOUND);

  res.json(student);
};

const deleteStudent = async (req, res) => {
  const student = await Student.findOneAndDelete({ id: Number(req.params.id) });
  if (!student) return res.status(404).json(NOT_FOUND);

  res.json({ message: "Оюутан амжилттай устгагдлаа", student });
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
};