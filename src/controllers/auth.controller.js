const asyncHandler = require("express-async-handler");
const AuthService = require("../services/auth.service");
const { sendMail } = require("../services/mail.service");

exports.showRegisterPage = (req, res) => {
  res.render("auth/register");
};

exports.postRegisterPage = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  try {
    await AuthService.registerUser(email, password, name);
    return res.redirect("/login");
  } catch (error) {
    if (error.code === "EMAIL_EXISTS") {
      req.flash("errors", {
        email: { msg: req.t("auth.errors.emailExists") },
      });
      req.flash("old", { name, email });
      return res.redirect("/register");
    }
    throw error;
  }
});

exports.showLoginPage = (req, res) => {
  res.render("auth/login");
};

exports.postLoginPage = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await AuthService.loginUser(email, password);

    req.session.isLoggedIn = true;
    req.session.userId = user.id;
    console.log("logged in userId:", req.session.userId);
    return req.session.save(() => {
      res.redirect("/");
    });
  } catch (error) {
    if (error.code === "INVALID_CREDENTIALS") {
      req.flash("errors", {
        general: { msg: req.t("auth.errors.invalidCredentials") },
      });
      req.flash("old", { email });
      return res.redirect("/login");
    }
    throw error;
  }
});

exports.showForgotPasswordPage = (req, res) => {
  res.render("auth/forgotPassword");
};

exports.postRequestPasswordReset = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  await AuthService.requestPasswordReset(email);

  req.session.resetEmail = email;

  res.render("auth/checkEmail");
});

exports.showCheckEmailPage = (req, res) => {
  const email = req.session.resetEmail;

  // Prevent direct access to the page
  if (!email) {
    return res.redirect("/forgotpassword");
  }

  // Remove email after retrieving it
  delete req.session.resetEmail;

  res.render("auth/checkEmail", { email });
};

exports.showResetPasswordPage = asyncHandler(async (req, res) => {
  const isValid = await AuthService.verifyResetToken(req.params.token);

  if (!isValid) {
    return res.status(400).render("auth/linkExpired");
  }

  res.render("auth/resetPassword", { token: req.params.token });
});

exports.postResetPassword = asyncHandler(async (req, res) => {
  try {
    await AuthService.resetPassword(req.params.token, req.body.password);
    return res.redirect("/login");
  } catch (error) {
    if (error.code === "INVALID_OR_EXPIRED_TOKEN") {
      return res.status(400).render("auth/linkExpired");
    }
    throw error;
  }
});

exports.logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);

    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
};
