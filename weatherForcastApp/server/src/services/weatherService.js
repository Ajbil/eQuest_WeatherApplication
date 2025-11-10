const axios = require('axios');

const OPENWEATHER_KEY = process.env.OPENWEATHER_API_KEY;
const CACHE_TTL = (parseInt(process.env.CACHE_TTL_SECONDS || '60', 10)) * 1000;
const DEFAULT_ZIP_COUNTRY = process.env.DEFAULT_ZIP_COUNTRY || 'IN';

// console.log("✅ Loaded OpenWeather API key (first 6 chars):", OPENWEATHER_KEY?.slice(0, 6));

// simple in-memory cache for weather data to reduce API calls
const cache = new Map();
function cacheGet(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}
function cacheSet(key, value) {
  cache.set(key, { ts: Date.now(), value });
}

// to limit API calls - rate limiting steP
let lastCallTime = 0;
const MIN_INTERVAL = 1000; 

// helper to call OpenWeather API
async function callOpenWeather(params) {
  if (!OPENWEATHER_KEY) {
    throw { status: 500, message: 'OPENWEATHER_API_KEY not configured on server' };
  }

  const now = Date.now();
  if (now - lastCallTime < MIN_INTERVAL) {
    throw { status: 429, message: "Too many requests, please wait a moment." };
  }
  lastCallTime = now;

  try {
    const resp = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: { ...params, appid: OPENWEATHER_KEY, units: 'metric' },
    });
    return resp.data;
  } catch (err) {
    if (err.response) {
      const status = err.response.status;
      if (status === 401) throw { status: 500, message: 'Invalid OpenWeather API key' };
      if (status === 404) throw { status: 404, message: 'Location not found' };
      if (status === 429) throw { status: 429, message: 'Rate limit exceeded. Try again later.' }; // for third party Api rate limit 
      throw {
        status,
        message:
          err.response.data && err.response.data.message
            ? err.response.data.message
            : 'OpenWeather API error',
      };
    }
    throw { status: 500, message: 'Failed to connect to OpenWeatherMap' };
  }
}

// main function
async function fetchByQuery(q) {
  const key = `weather:${q.toLowerCase()}`;
  const cached = cacheGet(key);
  if (cached) return { source: 'cache', ...cached };

  // detect lat,lon pattern if there more than 3-7 digits then its coordinates else city
const coordRegex = /^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/;
const zipRegex = /^\d{3,7}$/;

let params;

if (coordRegex.test(q)) {
  // e.g. "28.61,77.20"
  const [lat, lon] = q.split(",").map(Number);
  params = { lat, lon };
} else if (zipRegex.test(q)) {
  // e.g. "560001"
  params = { zip: `${q},${DEFAULT_ZIP_COUNTRY}` };
} else {
  // city name
  params = { q };
}


  const data = await callOpenWeather(params);

  const formatted = {
    location: {
      name: data.name,
      country: data.sys?.country,
      lat: data.coord?.lat,
      lon: data.coord?.lon,
    },
    current: {
      temperature: data.main?.temp,
      feels_like: data.main?.feels_like,
      humidity: data.main?.humidity,
      pressure: data.main?.pressure,
      wind_speed: data.wind?.speed,
      weather: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
    },
  };

  cacheSet(key, formatted);
  return formatted;
}

module.exports = { fetchByQuery };
