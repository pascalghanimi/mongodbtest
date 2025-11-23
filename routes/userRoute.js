const express = require("express");
const {
  createUser,
  loginUser,
  getUser,
} = require("../controller/userController");
const validateToken = require("../middleware/validateTokenHandler");

const router = express.Router();

router.post("/register", createUser);

router.post("/login", loginUser);

router.get("/current", validateToken, getUser);

module.exports = router;
