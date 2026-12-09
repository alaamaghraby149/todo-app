const session = require('express-session')
const { MongoStore } = require('connect-mongo');
const mongoose = require('mongoose');

module.exports = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 48,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  },
  store: MongoStore.create({
    mongoUrl: process.env.DB_URI
  }),
})