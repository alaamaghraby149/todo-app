class AppError extends Error {
  constructor(messageKey, statusCode, errors = null) {
    super(messageKey);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.errors = errors;
  }

  static badRequest(messageKey = 'errors.badRequest') {
    return new AppError(messageKey, 400);
  }

  static unauthorized(messageKey = 'errors.unauthorized') {
    return new AppError(messageKey, 401);
  }

  static forbidden(messageKey = 'errors.forbidden') {
    return new AppError(messageKey, 403);
  }

  static notFound(messageKey = 'errors.notFound') {
    return new AppError(messageKey, 404);
  }

  static conflict(messageKey = 'errors.conflict') {
    return new AppError(messageKey, 409);
  }

  static validation(errors, messageKey = 'errors.validation') {
    return new AppError(messageKey, 422, errors);
  }

  static internal(messageKey = 'errors.internal') {
    return new AppError(messageKey, 500);
  }
}

module.exports = AppError;
