// Даалгавар 3: Request validation middleware
// Төслийн Course загвар: code, name, credits (+ заавал биш departmentId, teacherId, roomId)

const isText = v => typeof v === "string" && v.trim() !== "";
const isId = v => v === "" || Number.isInteger(Number(v)) && Number(v) > 0;

function collectErrors(body, { partial }) {
  const errors = [];
  const has = k => body[k] !== undefined;

  // PUT/POST: заавал байх ёстой. PATCH: ирсэн талбарыг л шалгана.
  if (!partial || has("code")) {
    if (!isText(body.code)) errors.push("code талбар шаардлагатай (текст)");
  }
  if (!partial || has("name")) {
    if (!isText(body.name)) errors.push("name талбар шаардлагатай (текст)");
  }
  if (!partial || has("credits")) {
    if (!Number.isInteger(body.credits) || body.credits <= 0) {
      errors.push("credits эерэг бүхэл тоо байх ёстой");
    }
  }
  ["departmentId", "teacherId", "roomId"].forEach(k => {
    if (has(k) && !isId(body[k])) errors.push(`${k} эерэг бүхэл тоо байх ёстой`);
  });

  return errors;
}

function makeValidator(options) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        message: "Validation failed",
        errors: ["Request body нь JSON object байх ёстой"]
      });
    }

    const errors = collectErrors(body, options);
    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }
    next();
  };
}

// POST, PUT: бүх талбар шаардлагатай
const validateCourse = makeValidator({ partial: false });
// PATCH: зөвхөн ирсэн талбарыг шалгана
const validateCoursePatch = makeValidator({ partial: true });

module.exports = { validateCourse, validateCoursePatch };
