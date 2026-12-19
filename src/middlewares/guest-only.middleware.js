const guestOnly = (req, res, next) => (req.user ? res.redirect('/todos') : next());

module.exports = guestOnly;
