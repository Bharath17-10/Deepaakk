const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Home Page');
});

app.get('/about/:name/', (req, res) => {
  res.send(`About Page ${req.params.name}`);
});

module.exports = app;
