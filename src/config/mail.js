require("dotenv").config();

module.exports = {
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  secure: false,
  from: process.env.MAIL_FROM,
};
