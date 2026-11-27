const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
} = require("../controllers/student-controller");
const { authenticateToken } = require("../middleware/auth");
const { authorizeRoles } = require("../middleware/authorize");
const idParam = require("../utils/idParam");

router.param("id", idParam("Оюутан олдсонгүй"));

// Нэвтэрсэн бүх хэрэглэгч харна
router.get("/", authenticateToken, getAllStudents);
router.get("/:id", authenticateToken, getStudentById);

// Оюутан бүртгэх, засах: admin, teacher
router.post("/", authenticateToken, authorizeRoles("admin", "teacher"), createStudent);
router.put("/:id", authenticateToken, authorizeRoles("admin", "teacher"), updateStudent);
router.patch("/:id", authenticateToken, authorizeRoles("admin", "teacher"), patchStudent);

// Устгах: зөвхөн admin
router.delete("/:id", authenticateToken, authorizeRoles("admin"), deleteStudent);

module.exports = router;
