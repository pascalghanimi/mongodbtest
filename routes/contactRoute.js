const express = require("express");
const {
  getContacts,
  getContact,
  createContact,
  updateContact,
} = require("../controller/contactController");
const validateToken = require("../middleware/validateTokenHandler");

const router = express.Router();

router.use(validateToken);

router.get("/", getContacts);

router.get("/:id", getContact);

router.post("/", createContact);

router.patch("/:id", updateContact);

module.exports = router;
