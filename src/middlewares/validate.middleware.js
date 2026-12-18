const { validationResult } = require('express-validator');
const AppError = require('../utils/app-error');

const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = Object.fromEntries(
    Object.entries(result.mapped()).map(([field, { msg }]) => [field, msg]),
  );

  next(AppError.validation(errors));
};

module.exports = validateRequest;
