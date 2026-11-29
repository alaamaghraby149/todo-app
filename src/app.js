const express = require("express");
const app = express();
const path = require("path");
const flash = require("connect-flash");
const session = require("../src/config/session");
const setLocals = require("../src/middlewares/setLocals");
const routes = require("./routes");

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
app.use(flash);

// Shared Vars (SetLocals)
app.use(setLocals);

// Routes
app.use(routes);

// Error Handler

module.exports = app;
