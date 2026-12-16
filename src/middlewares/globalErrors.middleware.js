const AppError = require("../utils/appError");

const handleCastError = (err) => {
  return new AppError(
    `Invalid ${err.path}: ${err.value}. Expected a valid ID.`,
    400,
  );
};

const handleValidationError = (err) => {
  return new AppError(`Validation failed: ${err.message}`, 400);
};

const handleDuplicateKeyError = (err) => {
  return new AppError(`Duplicate value: This field already exists.`, 409);
};

const handleJsonWebTokenError = (err) => {
  return new AppError(`Invalid token. Please log in again.`, 401);
};

const handleTokenExpiredError = (err) => {
  return new AppError(`Your token has expired. Please log in again.`, 401);
};

const handleSyntaxError = (err) => {
  return new AppError(`Invalid JSON format in request body.`, 400);
};

const handleTypeError = (err) => {
  return new AppError(`An unexpected type error occurred.`, 500);
};

const handleReferenceError = (err) => {
  return new AppError(`An unexpected reference error occurred.`, 500);
};

const handleInternalServerError = (err) => {
  return new AppError("Something went wrong on the server.", 500);
};

const globalError = (err, req, res, next) => {
  console.log("ERROR IS ", err)  
  if (err.name === "CastError") err = handleCastError(err);

  if (err.name === "ValidationError") err = handleValidationError(err);

  if (err.code === 11000) err = handleDuplicateKeyError(err);

  if (err.name === "JsonWebTokenError") err = handleJsonWebTokenError(err);

  if (err.name === "TokenExpiredError") err = handleTokenExpiredError(err);

  if (err.name === "SyntaxError") err = handleSyntaxError(err);

  if (err.name === "TypeError") err = handleTypeError(err);

  if (err.name === "ReferenceError") err = handleReferenceError(err);

  // Handle unexpected server errors
  if (!err.statusCode) err = handleInternalServerError(err);

  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "development") {
    sendErrorForDev(err, res);
  } else {
    sendErrorForProduction(err, res);
  }
};

const sendErrorForDev = (err, res) => {
  return res.status(err.statusCode).render("error", {
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorForProduction = (err, res) => {
  if (err.isOperational) {
    return res.status(err.statusCode).render("error", {
      status: err.status,
      message: err.message,
    });
  }

  return res.status(500).render("error", {
    status: "error",
    message: "Something went wrong on the server.",
  });
};

module.exports = globalError;
