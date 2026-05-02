const express = require('express');
const app = express();
require('dotenv').config();
const port = process.env.PORT || 3005;
app.set('view engine', 'ejs');
app.use(express.static('view'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
const { createPath } = require('./helpers');
const { todosRoutes } = require('./routes');

app.use('/', todosRoutes)

app.listen(port, err => err ? console.log(`internal server error`, err) : console.log(`server iz successfuly running in port: ${port}`));