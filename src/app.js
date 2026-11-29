const express = require('express');
const app = express();
const path = require('path');
const flash = require('connect-flash')
// Views
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

const session = require('../src/config/session')
const setLocals = require('../src/middlewares/setLocals')
// Body Parser
app.use(express.urlencoded({ extended: true }));

// Session
app.use(session)

// Flash
app.use(flash)
// Shared Vars (SetLocals)
app.use(setLocals)
// Routes

// Error Handler

module.exports = app