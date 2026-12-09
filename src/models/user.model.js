const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const SALT_WORK_FACTOR = 10;

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name required"],
      trim: true,
      minlength: [3, "Too short user name"],
      maxlength: [15, "Too long user name"],
    },
    email: {
      type: String,
      required: [true, "E-mail is required"],
      unique: [true, "This email is already exists"], 
      trim: true,
      lowercase: true,
      maxlength: [254, "Too long email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      select: false,
    },
    passwordResetToken: String,
passwordResetExpires: Date,
  },
  { timestamps: true },
  { strict: false }
);

UserSchema.pre("save", async function () {
  const user = this;

  // Only hash the password if it has been modified (or is new)
  if (!user.isModified("password")) return;

  user.password = await bcrypt.hash(user.password, SALT_WORK_FACTOR);
});

module.exports = mongoose.model("User", UserSchema);
