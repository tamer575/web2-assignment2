const express = require('express');
const songsRoutes = require('./routes/songs.routes');
const wrongMethod = require('./middleware/wrongMethod');

const app = express();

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

module.exports = app;
