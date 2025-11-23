const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const User = require("../models/userSchema");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const createUser = asyncHandler(async (req, res) => {
  const { email, username, password } = req.body;

  if (!email || !username || !password) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("Email already in use!");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    username,
    password: hashedPassword,
  });

  res.status(201).json({
    email: email,
    _id: user._id,
  });
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and Password are mandatory");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Invalid Email Or Password!");
  }

  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    res.status(401);
    throw new Error("Invalid Email Or Password!");
  }

  const accessToken = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_TOKEN,
    {
      expiresIn: "1d",
    }
  );

  res.status(200).json({
    email: user.email,
    _id: user._id,
    accessToken,
  });
});

const getUser = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});

module.exports = { createUser, loginUser, getUser };
