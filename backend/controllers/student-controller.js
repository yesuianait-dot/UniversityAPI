const { load, save, nextId } = require("../utils/store");

const valid = b => b.firstName && b.lastName && b.email;

const getAllStudents = (req, res) => {
  let students = load("students");
  const search = req.query.search;

  if (search) {
    students = students.filter(s =>
      s.firstName.toLowerCase().includes(String(search).toLowerCase())
    );
  }

  res.json(students);
};

const getStudentById = (req, res) => {
  const student = load("students").find(s => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Оюутан олдсонгүй" });
  }

  res.json(student);
};

const createStudent = (req, res) => {
  if (!valid(req.body)) {
    return res
      .status(400)
      .json({ message: "firstName, lastName and email are required" });
  }

  const students = load("students");

  const student = {
    id: nextId(students),
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email
  };

  students.push(student);
  save("students", students);

  res.status(201).json(student);
};

const updateStudent = (req, res) => {
  const students = load("students");
  const id = Number(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Оюутан олдсонгүй" });
  }
  if (!valid(req.body)) {
    return res
      .status(400)
      .json({ message: "firstName, lastName and email are required" });
  }

  const updatedStudent = {
    id,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email
  };

  students[index] = updatedStudent;
  save("students", students);

  res.json({
    message: "Оюутны мэдээлэл амжилттай засварлагдлаа",
    student: updatedStudent
  });
};

const patchStudent = (req, res) => {
  const students = load("students");
  const student = students.find(s => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Оюутан олдсонгүй" });
  }

  ["firstName", "lastName", "email"].forEach(k => {
    if (req.body[k] !== undefined) student[k] = req.body[k];
  });

  save("students", students);
  res.json(student);
};

const deleteStudent = (req, res) => {
  const students = load("students");
  const id = Number(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Оюутан олдсонгүй" });
  }

  save("students", students.filter(s => s.id !== id));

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
