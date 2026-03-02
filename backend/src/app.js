const express = require('express');
const movieRouter = require('./routes/movie.routes');
const app = express();

app.use(express.json());

app.use('/api/auth/movie',movieRouter);

module.exports = app;