const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { nextId } = require("../models/Counter");

const DUMMY_HASH = bcrypt.hashSync("dummy-password", 10);
const CI = { locale: "en", strength: 2 }; // том/жижиг үсэг ялгахгүй

const register = async (req, res) => {
  const username =
    typeof req.body.username === "string" ? req.body.username.trim() : "";
  const password =
    typeof req.body.password === "string" ? req.body.password : "";

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "username and password are required" });
  }
  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "password must be at least 8 characters" });
  }

  const exists = await User.exists({ username }).collation(CI);
  if (exists) {
    return res.status(409).json({ message: "Username already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({
      id: await nextId("users"),
      username,
      passwordHash,
      role: "student" // шинэ хэрэглэгч үргэлж student
    });
    res
      .status(201)
      .json({ id: user.id, username: user.username, role: user.role });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Username already exists" });
    }
    throw err;
  }
};

const login = async (req, res) => {
  const username =
    typeof req.body.username === "string" ? req.body.username.trim() : "";
  const password =
    typeof req.body.password === "string" ? req.body.password : "";

  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "username and password are required" });
  }

  const user = await User.findOne({ username }).collation(CI);

  const ok = await bcrypt.compare(
    password,
    user ? user.passwordHash : DUMMY_HASH
  );
  if (!user || !ok) {
    return res.status(401).json({ message: "Invalid username or password" });
  }

  const token = jwt.sign(
    { sub: String(user.id), username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h", algorithm: "HS256" }
  );

  res.json({
    token,
    user: { id: user.id, username: user.username, role: user.role }
  });
};

const me = (req, res) => {
  res.json(req.user);
};

module.exports = { register, login, me };