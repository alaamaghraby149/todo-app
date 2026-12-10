const express = require("express");
const app = express();
const path = require("path");
const flash = require("connect-flash");
const session = require("../src/config/session");
const languageMiddleware = require("./middlewares/language.middleware");
const setLocalsMiddleware = require("./middlewares/setLocals.middleware");
const errorMiddleware = require("./middlewares/globalErrors.middleware");
const authRoutes = require("./routes");
const AppError = require("./utils/appError");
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

// Shared Vars (SetLocals)
app.use(setLocalsMiddleware);

// Routes
app.use(authRoutes);

// Unhandled routes
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl}`, 404));
});

// Error Handler
app.use(errorMiddleware);

module.exports = app;
