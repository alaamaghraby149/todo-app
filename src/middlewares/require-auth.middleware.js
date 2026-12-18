const requireAuth = (req, res, next) => {
  if (req.user) return next();

  if (req.method === 'GET') req.session.returnTo = req.originalUrl;
  req.flash('error', 'auth.errors.loginRequired');
  res.redirect('/login');
};

module.exports = requireAuth;
