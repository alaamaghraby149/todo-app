const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require('method-override')
const flash = require("connect-flash");
const session = require("./config/session");
const languageMiddleware = require("./middlewares/language.middleware");
const loadCurrentUser = require("./middlewares/current-user.middleware");
const viewLocals = require("./middlewares/view-locals.middleware");
const { notFound, errorHandler } = require("./middlewares/error.middleware");
const routes = require("./routes/index");

// Views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Body Parser
app.use(express.urlencoded({ extended: true }));

// Session
app.use(session);

// Flash
app.use(flash());

// Language
app.use(languageMiddleware);

// Current User
app.use(loadCurrentUser);

// Shared View Variables
app.use(viewLocals);

// Method override
app.use(methodOverride('_method'));

// Routes
app.use(routes);

// Errors
app.use(notFound);
app.use(errorHandler);

module.exports = app;
