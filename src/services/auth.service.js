const User = require("../models/user.model");
const AppError = require("../utils/appError");
const bcrypt = require("bcrypt");
const { randomBytes, createHash } = require("crypto");
const { sendMail } = require("./mail.service");

class AuthService {
  async registerUser(email, password, name) {
    const isExists = await User.findOne({ email });
    if (isExists) {
      throw new AppError("Email already exists", 409, "EMAIL_EXISTS");
    }

    const user = await User.create({ email, password, name });
    return { id: user.id, email: user.email };
  }

  async loginUser(email, password) {
    const user = await User.findOne({ email }).select("+password");

    const isMatch = user && (await bcrypt.compare(password, user.password));
    if (!isMatch) {
      throw new AppError(
        "Invalid email or password",
        401,
        "INVALID_CREDENTIALS",
      );
    }

    return { id: user.id, email: user.email };
  }

  async requestPasswordReset(email) {
    const user = await User.findOne({ email });
    if (!user) return;

    const token = randomBytes(32).toString("hex");
    const hashedToken = createHash("sha256").update(token).digest("hex");
    const TOKEN_TTL_MINUTES = 10;

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires = new Date(
      Date.now() + TOKEN_TTL_MINUTES * 60 * 1000,
    );
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/resetpassword/${token}`;

    await sendMail({
      to: user.email,
      subject: "Reset your password",
      html: `
      <p>We received a request to reset your password.</p>
      <p><a href="${resetUrl}">Reset password</a></p>
      <p>This link expires in ${TOKEN_TTL_MINUTES} minutes. If you didn't request this, ignore this email.</p>
    `,
    });
  }

  async resetPassword(token, newPassword) {
    const hashedToken = createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
      throw new AppError('Invalid or expired token', 400, 'INVALID_OR_EXPIRED_TOKEN')
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();
  }

  async verifyResetToken(token) {
    const hashedToken = createHash("sha256").update(token).digest("hex");

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    });

    return !!user;
  }
}

module.exports = new AuthService();
