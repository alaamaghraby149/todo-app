const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const path = require('path');
const authRoute = require('./routes/auth.route')

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs')
app.use(bodyParser.urlencoded({ extended: true }));

app.use(authRoute)

module.exports = app