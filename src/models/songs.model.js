const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '..', '..', 'data', 'songs.json');

async function readSongs() {
  try {
    const text = await fs.readFile(FILE, 'utf-8');
    return JSON.parse(text);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function saveSongs(songs) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(songs, null, 2), 'utf-8');
}

function getFields(body) {
  const song = {};
  for (const field of ['title', 'artist', 'genre', 'durationSec']) {
    if (body[field] !== undefined) song[field] = body[field];
  }
  return song;
}

function checkSong(body, isPatch = false) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return ['body must be an object'];
  }

  const errors = [];

  if (!isPatch || body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title is required and must be text');
    }
  }

  if (!isPatch || body.artist !== undefined) {
    if (typeof body.artist !== 'string' || body.artist.trim() === '') {
      errors.push('artist is required and must be text');
    }
  }

  if (body.genre !== undefined && typeof body.genre !== 'string') {
    errors.push('genre must be text');
  }

  if (body.durationSec !== undefined) {
    if (!Number.isInteger(body.durationSec) || body.durationSec <= 0) {
      errors.push('durationSec must be a whole number above 0');
    }
  }

  return errors;
}

async function getSongs(artist) {
  const songs = await readSongs();
  if (artist === undefined) return songs;
  return songs.filter((song) => song.artist.toLowerCase() === String(artist).toLowerCase());
}

async function getSong(id) {
  const songs = await readSongs();
  return songs.find((song) => song.id === id);
}

async function addSong(body) {
  const songs = await readSongs();
  const now = new Date().toISOString();
  const song = { id: crypto.randomUUID(), ...getFields(body), createdAt: now, updatedAt: now };
  songs.push(song);
  await saveSongs(songs);
  return song;
}

async function replaceSong(id, body) {
  const songs = await readSongs();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return undefined;

  const createdAt = songs[index].createdAt;
  const updatedAt = new Date().toISOString();
  songs[index] = { id, ...getFields(body), createdAt, updatedAt };
  await saveSongs(songs);
  return songs[index];
}

async function updateSong(id, body) {
  const songs = await readSongs();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return undefined;

  songs[index] = { ...songs[index], ...getFields(body), updatedAt: new Date().toISOString() };
  await saveSongs(songs);
  return songs[index];
}

async function deleteSong(id) {
  const songs = await readSongs();
  const index = songs.findIndex((song) => song.id === id);
  if (index === -1) return false;

  songs.splice(index, 1);
  await saveSongs(songs);
  return true;
}

module.exports = { checkSong, getSongs, getSong, addSong, replaceSong, updateSong, deleteSong };
