const fetch = require('node-fetch');
const querystring = require('querystring');

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

let appToken = null;
let tokenExpiry = 0;

async function getAppAccessToken(){
  const now = Date.now();
  if (appToken && now < tokenExpiry - 5000) return appToken; // cached
  const resp = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: querystring.stringify({ grant_type: 'client_credentials' })
  });
  const data = await resp.json();
  if (!data.access_token) throw new Error('Failed to fetch Spotify app token: ' + JSON.stringify(data));
  appToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in * 1000);
  return appToken;
}

module.exports = { getAppAccessToken }; 
