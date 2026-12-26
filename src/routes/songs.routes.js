const express = require('express');
const songs = require('../controllers/songs.controller');
const wrongMethod = require('../middleware/wrongMethod');

const router = express.Router();

router
  .route('/')
  .get(songs.getSongs)
  .post(songs.addSong)
  .all(wrongMethod('GET, POST'));

router
  .route('/:id')
  .get(songs.getSong)
  .put(songs.replaceSong)
  .patch(songs.updateSong)
  .delete(songs.deleteSong)
  .all(wrongMethod('GET, PUT, PATCH, DELETE'));

module.exports = router;
