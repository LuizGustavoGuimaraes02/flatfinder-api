const express = require('express');
const usersRouter = require('./routes/users');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'FlatFinder API is running',
  });
});

app.use('/users', usersRouter);

module.exports = app;