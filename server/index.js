const express = require('express');
const fetch = require('node-fetch');
const { getAppAccessToken } = require('./spotify-client');
const cors = require('cors');

const app = express();
app.use(express.json());

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));

// Utility to call Spotify Web API with app token
async function spotifyFetch(path, params = {}) {
  const token = await getAppAccessToken();
  const qs = params && Object.keys(params).length ? '?' + new URLSearchParams(params).toString() : '';
  const resp = await fetch(`https://api.spotify.com/v1${path}${qs}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Spotify API ${path} failed: ${resp.status} ${txt}`);
  }
  return resp.json();
}

// 1) Search: /api/search?q=...&type=track,artist,album
app.get('/api/search', async (req, res) => {
  const q = req.query.q;
  if (!q) return res.status(400).json({ error: 'query required' });
  const type = req.query.type || 'track,artist,album';
  try {
    const data = await spotifyFetch('/search', { q, type, limit: 12, market: 'US' });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'search_failed' });
  }
});

// 2) Track metadata including preview and album images: /api/track/:id
app.get('/api/track/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const track = await spotifyFetch(`/tracks/${id}`, { market: 'US' });
    const result = {
      id: track.id,
      name: track.name,
      artists: track.artists.map(a => ({ id: a.id, name: a.name })),
      album: {
        id: track.album.id,
        name: track.album.name,
        images: track.album.images
      },
      preview_url: track.preview_url,
      duration_ms: track.duration_ms,
      external_urls: track.external_urls,
      popularity: track.popularity
    };
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'track_failed' });
  }
});

// 3) Artist images: /api/artist/:id
app.get('/api/artist/:id', async (req,res) => {
  const id = req.params.id;
  try {
    const artist = await spotifyFetch(`/artists/${id}`);
    res.json({ id: artist.id, name: artist.name, images: artist.images, genres: artist.genres });
  } catch(err) {
    console.error(err);
    res.status(500).json({ error: 'artist_failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));
