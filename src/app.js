const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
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
});

module.exports = app;
