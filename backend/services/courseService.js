// services/courseService.js
async function registerStudent(courseRepository, courseId, studentId) {
  if (courseId == null || studentId == null) {
    throw new Error("courseId болон studentId шаардлагатай");
  }

  const course = await courseRepository.findById(courseId);
  if (!course) throw new Error("Хичээл олдсонгүй");

  if (course.status !== "open") {
    throw new Error("Бүртгэл хаагдсан байна");
  }

  if ((course.studentIds || []).includes(studentId)) {
    throw new Error("Оюутан аль хэдийн бүртгэлтэй байна");
  }

  await courseRepository.addStudent(courseId, studentId);
  return { success: true, courseId, studentId };
}

module.exports = { registerStudent };