// server/server.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/openmeteo", async (req, res) => {
  try {
    const { lat, lon, past_days = 0 } = req.query;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=shortwave_radiation,direct_radiation,diffuse_radiation,temperature_2m&timezone=auto&past_days=${past_days}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: "Open-Meteo fetch failed" });
  }
});

app.get("/api/forecast", async (req, res) => {
  try {
    const { lat, lon, days = 7 } = req.query;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=shortwave_radiation,direct_radiation,diffuse_radiation,temperature_2m&timezone=auto&forecast_days=${days}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: "Forecast fetch failed" });
  }
});

app.get("/api/nasapower", async (req, res) => {
  try {
    const { lat, lon, start, end, "time-standard": tstd = "LST" } = req.query;
    const url = `https://power.larc.nasa.gov/api/temporal/hourly/point?parameters=ALLSKY_SFC_SW_DWN,T2M&community=RE&longitude=${lon}&latitude=${lat}&start=${start}&end=${end}&time-standard=${tstd}&format=JSON`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    console.error("NASAPOWER error:", e.message);
    res.status(500).json({ error: "NASA POWER fetch failed" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server proxy listening at http://localhost:${PORT}`));
