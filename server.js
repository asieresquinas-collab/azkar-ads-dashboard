const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint para datos de campaña (se actualizará con Google Ads Script)
let campaignData = {
  lastUpdate: new Date().toISOString(),
  campaign: {
    name: "Captación Pros Bilbao",
    status: "Aprendizaje",
    type: "Performance Max",
    budget: 5.00,
    startDate: "2026-07-08"
  },
  today: { impressions: 0, clicks: 0, cost: 0, conversions: 0, ctr: 0 },
  total: { impressions: 0, clicks: 0, cost: 0, conversions: 0, ctr: 0 },
  daily: [],
  locations: [],
  devices: [],
  searchTerms: []
};

// GET datos actuales
app.get('/api/data', (req, res) => {
  res.json(campaignData);
});

// POST actualizar datos (desde Google Ads Script)
app.post('/api/update', (req, res) => {
  const key = req.headers['x-api-key'];
  if (key !== process.env.API_KEY && key !== 'azkar-ads-2026') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  campaignData = { ...campaignData, ...req.body, lastUpdate: new Date().toISOString() };
  res.json({ ok: true });
});

// Manifest PWA
app.get('/manifest.json', (req, res) => {
  res.json({
    name: "Azkar Ads Dashboard",
    short_name: "Azkar Ads",
    description: "Dashboard de Google Ads - Azkar Servicios",
    start_url: "/",
    display: "standalone",
    background_color: "#1a1a2e",
    theme_color: "#F08019",
    orientation: "portrait",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Azkar Ads Dashboard running on port ${PORT}`));
