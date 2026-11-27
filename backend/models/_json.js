// JSON-д _id, __v-г гаргахгүй, зөвхөн тоон `id` үлдээнэ (frontend өөрчлөгдөхгүй)
module.exports = function cleanJson(schema) {
  schema.set("toJSON", {
    versionKey: false,
    transform: (_doc, ret) => {
      delete ret._id;
      return ret;
    }
  });
};
