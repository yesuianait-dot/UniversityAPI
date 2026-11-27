// /:id нь бүхэл тоо биш бол Mongo руу query явуулахгүй шууд 404 өгнө
module.exports = function idParam(notFoundMessage) {
  return (req, res, next, value) => {
    if (!Number.isInteger(Number(value))) {
      return res.status(404).json({ message: notFoundMessage });
    }
    next();
  };
};
