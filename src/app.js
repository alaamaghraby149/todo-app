const express = require('express');
const app = express();
const path = require('path');

// Views
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'));

// Static Files
const session = require('../src/config/session')

// Body Parser
app.use(express.urlencoded({ extended: true }));

// Session
app.use(session)

// Flash

// Shared Vars (SetLocals)

// Routes

// Error Handler

module.exports = app