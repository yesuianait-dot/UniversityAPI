// Даалгавар 4: Төвлөрсөн алдааны боловсруулалт (4 параметртэй => error middleware)
function errorHandler(err, req, res, next) {
  // Хариу аль хэдийн явж эхэлсэн бол Express-д шилжүүлнэ
  if (res.headersSent) return next(err);

  // Буруу JSON body (express.json() үүсгэнэ)
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  const statusCode = err.statusCode || err.status || 500;

  if (statusCode >= 500) {
    // Stack trace-ийг зөвхөн серверийн лог руу бичнэ, клиентэд буцаахгүй
    console.error(err.stack || err);
  }

  res.status(statusCode).json({
    message: statusCode >= 500 ? "Internal server error" : err.message
  });
}

module.exports = { errorHandler };
