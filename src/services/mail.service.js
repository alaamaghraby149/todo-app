const nodemailer = require("nodemailer");
const config = require("../config/mail");

const transporter = nodemailer.createTransport({
  host: config.host,
  port: config.port,
  secure: config.secure,
});

async function sendMail({ to, subject, html }) {
  return transporter.sendMail({
    from: config.from,
    to,
    subject,
    html,
  });
}

module.exports = { sendMail };
