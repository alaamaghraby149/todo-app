const User = require('../models/user.model');

const loadCurrentUser = async (req, res, next) => {
  req.user = null;
  res.locals.currentUser = null;

  const { userId } = req.session;
  if (!userId) return next();

  const user = await User.findById(userId).select('name email');
  if (!user) {
    delete req.session.userId;
    return next();
  }

  req.user = user;
  res.locals.currentUser = user;
  next();
};

module.exports = loadCurrentUser;
