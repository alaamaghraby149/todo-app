const { validationResult } = require("express-validator");

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(err =>{
      return err['msg']
    })

   req.flash('errors', messages[0])
   return res.redirect(req.originalUrl)
  }
  next();
};
