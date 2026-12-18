const AppError = require('../utils/app-error');
const { backPath } = require('../utils/redirect');

const MONGO_DUPLICATE_KEY = 11000;
const HIDDEN_OLD_FIELDS = ['password', 'confirmPassword'];

const mongooseFieldErrors = (err) =>
  Object.fromEntries(Object.values(err.errors).map(({ path, message }) => [path, message]));

const toAppError = (err) => {
  if (err instanceof AppError) return err;
  if (err.name === 'CastError') return AppError.notFound();
  if (err.name === 'ValidationError') return AppError.validation(mongooseFieldErrors(err));
  if (err.code === MONGO_DUPLICATE_KEY) return AppError.conflict();
  return AppError.internal();
};

const oldInput = (body = {}) =>
  Object.fromEntries(Object.entries(body).filter(([field]) => !HIDDEN_OLD_FIELDS.includes(field)));

const redirectBackWithErrors = (req, res, { message, errors }) => {
  req.session.validation = { message, errors, old: oldInput(req.body) };
  res.redirect(backPath(req, req.originalUrl));
};

const notFound = (req, res, next) => {
  next(AppError.notFound());
};

// Express detects error handlers by their 4 arguments, so `next` must stay.
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const appError = toAppError(err);
  const { statusCode, message } = appError;

  if (appError.errors && req.method !== 'GET') {
    return redirectBackWithErrors(req, res, appError);
  }

  if (statusCode >= 500) console.error(err);

  res.status(statusCode).render('errors/error', {
    statusCode,
    message: req.t(message),
  });
};

module.exports = { notFound, errorHandler };
