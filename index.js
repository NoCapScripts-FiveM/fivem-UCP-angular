// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const STEAM_OPENID_URL = 'https://steamcommunity.com/openid/login';
const STEAM_API_KEY = process.env.STEAM_API_KEY;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:4200' }));
app.use(express.json());

async function fetchSteamProfile(steamId) {
  if (!STEAM_API_KEY) return null;

  const url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${STEAM_API_KEY}&steamids=${steamId}`;
  const steamRes = await fetch(url);
  if (!steamRes.ok) return null;

  const data = await steamRes.json();
  const player = data?.response?.players?.[0];
  if (!player) return null;

  return {
    steamId: player.steamid,
    personaname: player.personaname,
    avatar: player.avatarfull,
    profileUrl: player.profileurl,
  };
}

// GET /api/verify — verifies Steam OpenID login, returns steamId + profile in one call
app.get('/api/verify', async (req, res) => {
  try {
    const params = new URLSearchParams(req.query);
    params.set('openid.mode', 'check_authentication');

    const steamRes = await fetch(`${STEAM_OPENID_URL}?${params}`);

    if (!steamRes.ok) {
      return res.status(502).json({ valid: false, error: 'Steam unreachable' });
    }

    const text = await steamRes.text();
    const isValid = text.includes('is_valid:true');

    if (!isValid) {
      return res.status(401).json({ valid: false, error: 'Invalid Steam login' });
    }

    const claimedId = req.query['openid.claimed_id'];
    const steamId = claimedId?.split('/').pop();

    if (!steamId) {
      return res.status(400).json({ valid: false, error: 'Missing claimed_id' });
    }

    const profile = await fetchSteamProfile(steamId);

    res.json({
      valid: true,
      steamId,
      personaname: profile?.personaname ?? null,
      avatar: profile?.avatar ?? null,
      profileUrl: profile?.profileUrl ?? null,
    });
  } catch (err) {
    console.error('Steam verify error:', err);
    res.status(500).json({ valid: false, error: 'Internal error' });
  }
});

// GET /api/profile/:steamId — kept as a standalone endpoint for re-fetching profile later
app.get('/api/profile/:steamId', async (req, res) => {
  if (!STEAM_API_KEY) {
    return res.status(501).json({ error: 'STEAM_API_KEY not configured' });
  }

  const profile = await fetchSteamProfile(req.params.steamId);

  if (!profile) {
    return res.status(404).json({ error: 'Player not found' });
  }

  res.json(profile);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => console.log(`✅ API running on http://localhost:${PORT}`));
