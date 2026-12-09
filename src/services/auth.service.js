const User = require("../models/user.model");
const AppError = require("../utils/appError");
const bcrypt = require("bcrypt");

class AuthService {
  async registerUser(email, password, name) {
    const isExists = await User.findOne({ email });
    if (isExists) {
      throw new AppError("Email already exists", 409, "EMAIL_EXISTS");
    }

    const user = await User.create({ email, password, name });
    return { id: user.id, email: user.email };
  }
}

module.exports = new AuthService();
