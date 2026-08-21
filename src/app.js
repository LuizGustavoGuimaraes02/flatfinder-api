const express = require('express');
const usersRouter = require('./routes/users');
const flatsRouter = require('./routes/flats');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'FlatFinder API is running',
  });
});

app.use('/users', usersRouter);
app.use('/flats', flatsRouter);

module.exports = app;