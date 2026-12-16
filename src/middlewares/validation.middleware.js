const { validationResult } = require("express-validator");

module.exports = (generalKey) => {
  return (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const inputErrors = errors.mapped();
      console.log("input errors: ", inputErrors);

      Object.keys(inputErrors).forEach((field) => {
        inputErrors[field].msg = req.t(inputErrors[field].msg);
      });

      if (generalKey) {
        inputErrors.general = { msg: req.t(generalKey) };
      }

      req.flash("errors", inputErrors);

      return res.redirect(req.originalUrl);
    }
    next();
  };
};
