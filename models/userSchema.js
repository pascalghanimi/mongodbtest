const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is mandatory!"],
      unique: [true, "Email already in use!"],
    },
    username: {
      type: String,
      required: [true, "Username is mandatory!"],
    },
    password: {
      type: String,
      required: [true, "Password is mandatory!"],
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
