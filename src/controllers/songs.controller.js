const model = require('../models/songs.model');

function sendNotFound(res) {
  res.status(404).json({ error: { status: 404, message: 'Song not found' } });
}

async function getSongs(req, res) {
  const songs = await model.getSongs(req.query.artist);
  res.json({ count: songs.length, data: songs });
}

async function getSong(req, res) {
  const song = await model.getSong(req.params.id);
  if (!song) return sendNotFound(res);
  res.json({ data: song });
}

async function addSong(req, res) {
  const song = await model.addSong(req.body);
  res.status(201).set('Location', `/api/songs/${song.id}`).json({ data: song });
}

async function replaceSong(req, res) {
  const song = await model.replaceSong(req.params.id, req.body);
  if (!song) return sendNotFound(res);
  res.json({ data: song });
}

async function updateSong(req, res) {
  const song = await model.updateSong(req.params.id, req.body);
  if (!song) return sendNotFound(res);
  res.json({ data: song });
}

async function deleteSong(req, res) {
  const deleted = await model.deleteSong(req.params.id);
  if (!deleted) return sendNotFound(res);
  res.status(204).end();
}

module.exports = { getSongs, getSong, addSong, replaceSong, updateSong, deleteSong };
