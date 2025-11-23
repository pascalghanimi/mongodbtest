const mongoose = require("mongoose");

const contactSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
      index: true,
    },
    name: {
      type: String,
      required: [true, "Enter a valid name"],
    },
    email: {
      type: String,
      required: [true, "Enter a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Enter a valid phone"],
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.model("Contact", contactSchema);

module.exports = Contact;
