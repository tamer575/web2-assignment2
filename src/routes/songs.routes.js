const express = require('express');
const songs = require('../controllers/songs.controller');
const { checkSong } = require('../models/songs.model');
const validate = require('../middleware/validate');
const wrongMethod = require('../middleware/wrongMethod');

const router = express.Router();

router
  .route('/')
  .get(songs.getSongs)
  .post(validate(checkSong), songs.addSong)
  .all(wrongMethod('GET, POST'));

router
  .route('/:id')
  .get(songs.getSong)
  .put(validate(checkSong), songs.replaceSong)
  .patch(validate(checkSong, true), songs.updateSong)
  .delete(songs.deleteSong)
  .all(wrongMethod('GET, PUT, PATCH, DELETE'));

module.exports = router;
