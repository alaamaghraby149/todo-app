const { validationResult } = require("express-validator");

module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const inputErrors = errors.mapped()
    console.log('input errors: ', inputErrors)

     Object.keys(inputErrors).forEach((field) => {
      inputErrors[field].msg = req.t(inputErrors[field].msg);
    });
    
   req.flash('errors', inputErrors)
   
   return res.redirect(req.originalUrl)
  }
  next();
};
