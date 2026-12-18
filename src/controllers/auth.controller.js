const AuthService = require("../services/auth.service");

exports.showRegisterPage = (req, res) => {
  res.render("auth/register");
};

exports.postRegisterPage = async (req, res) => {
  const { name, email, password } = req.body;

  await AuthService.registerUser(email, password, name);
  res.redirect("/login");
};

exports.showLoginPage = (req, res) => {
  res.render("auth/login");
};

exports.postLoginPage = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await AuthService.loginUser(email, password);
  const returnTo = req.session.returnTo ?? "/todos";

  req.session.regenerate((err) => {
    if (err) return next(err);

    req.session.userId = user.id;
    req.session.save((saveErr) => {
      if (saveErr) return next(saveErr);
      res.redirect(returnTo);
    });
  });
};

exports.showForgotPasswordPage = (req, res) => {
  res.render("auth/forgotPassword");
};

exports.postRequestPasswordReset = async (req, res, next) => {
  const { email } = req.body;

  await AuthService.requestPasswordReset(email);
  req.session.resetEmail = email;

  req.session.save((err) => {
    if (err) return next(err);
    res.redirect("/checkemail");
  });
};

exports.showCheckEmailPage = (req, res) => {
  const email = req.session.resetEmail;

  if (!email) {
    return res.redirect("/forgotpassword");
  }
  res.render("auth/checkEmail", { email });
};

exports.showResetPasswordPage = async (req, res) => {
  const isValid = await AuthService.verifyResetToken(req.params.token);

  if (!isValid) {
    return res.status(400).render("auth/linkExpired");
  }

  res.render("auth/resetPassword", { token: req.params.token });
};

exports.postResetPassword = async (req, res) => {
  const isReset = await AuthService.resetPassword(req.params.token, req.body.password);

  if (!isReset) {
    return res.status(400).render("auth/linkExpired");
  }

  res.redirect("/login");
};

exports.logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);

    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
};
