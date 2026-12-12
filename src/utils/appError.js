class AppError extends Error {
  constructor(message, statusCode = 400, code = '') {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
    this.code = code
    this.isOperational = true;
  }
}
module.exports = AppError;
