// Создаёт и настраивает приложение Express.
const express = require('express');

const BASE = '/api/songs';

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
        `GET ${BASE}`,
        `GET ${BASE}/:id`,
        `POST ${BASE}`,
        `PUT ${BASE}/:id`,
        `PATCH ${BASE}/:id`,
        `DELETE ${BASE}/:id`,
      ],
    },
  });
});

module.exports = app;
