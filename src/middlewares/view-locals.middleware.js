const viewLocals = (req, res, next) => {
  const { validation = {} } = req.session;
  delete req.session.validation;

  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.formMessage = validation.message ?? null;
  res.locals.errors = validation.errors ?? {};
  res.locals.old = validation.old ?? {};

  next();
};

module.exports = viewLocals;
