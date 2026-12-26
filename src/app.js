const express = require('express');
const songsRoutes = require('./routes/songs.routes');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const wrongMethod = require('./middleware/wrongMethod');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());

app
  .route('/')
  .get((req, res) => {
    res.json({
      data: {
        name: 'Ibraev Tamerlan',
        group: 'SE-2533',
        variant: 7,
        resource: 'songs',
        endpoints: [
          'GET /',
          'GET /api/songs',
          'GET /api/songs/:id',
          'POST /api/songs',
          'PUT /api/songs/:id',
          'PATCH /api/songs/:id',
          'DELETE /api/songs/:id',
        ],
      },
    });
  })
  .all(wrongMethod('GET'));

app.use('/api/songs', songsRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
