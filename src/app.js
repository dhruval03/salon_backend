const express = require('express');
const app = express();

const authRoutes = require('./routes/auth.routes');
const serviceRoutes = require('./routes/service.routes');
const errorMiddleware = require('./middlewares/error.middleware');

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);

app.use(errorMiddleware);

module.exports = app;
