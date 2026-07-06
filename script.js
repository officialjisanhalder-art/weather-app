/*
  WeatherNow - Main Script
  Author: Jisan Halder
  Fetches live weather from OpenWeatherMap API
  
  HOW TO GET YOUR FREE API KEY:
  1. Go to https://openweathermap.org/api
  2. Click "Sign Up" (it's free)
  3. Go to your profile > "My API Keys"
  4. Copy your key and paste it below
*/

// ==========================================
//  👇 PASTE YOUR FREE API KEY HERE
// ==========================================
const API_KEY = '50f7026056b7ba3d91ef7507d1068d52';
// ==========================================

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM elements
const cityInput     = document.getElementById('cityInput');
const searchBtn     = document.getElementById('searchBtn');
const weatherCard   = document.getElementById('weatherCard');
const forecastSection = document.getElementById('forecastSection');
const loader        = document.getElementById('loader');
const errorBox      = document.getElementById('errorBox');
const errorMsg      = document.getElementById('errorMsg');
const apiNotice     = document.getElementById('apiNotice');

// ===== WEATHER CONDITION → EMOJI MAP =====
function getWeatherEmoji(condition) {
  const map = {
    'Clear':        '☀️',
    'Clouds':       '⛅',
    'Rain':         '🌧️',
    'Drizzle':      '🌦️',
    'Thunderstorm': '⛈️',
    'Snow':         '❄️',
    'Mist':         '🌫️',
    'Smoke':        '🌫️',
    'Haze':         '🌁',
    'Dust':         '🌪️',
    'Fog':          '🌁',
    'Sand':         '🌪️',
    'Ash':          '🌋',
    'Squall':       '💨',
    'Tornado':      '🌪️',
  };
  return map[condition] || '🌤️';
}

// ===== BACKGROUND CLASS MAP =====
function getWeatherBgClass(condition, isNight) {
  if (isNight) return 'weather-night';
  const map = {
    'Clear':        'weather-clear',
    'Clouds':       'weather-clouds',
    'Rain':         'weather-rain',
    'Drizzle':      'weather-rain',
    'Thunderstorm': 'weather-thunder',
    'Snow':         'weather-snow',
    'Mist':         'weather-mist',
    'Fog':          'weather-mist',
    'Haze':         'weather-mist',
  };
  return map[condition] || 'weather-default';
}

// ===== FORMAT TIME =====
function formatTime(unixTimestamp, timezoneOffset) {
  // timezoneOffset is in seconds
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  return date.toUTCString().slice(17, 22); // HH:MM
}

// ===== FORMAT DATE =====
function formatDate(unixTimestamp, timezoneOffset) {
  const date = new Date((unixTimestamp + timezoneOffset) * 1000);
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  return date.toLocaleDateString('en-US', options);
}

// ===== FORMAT DAY =====
function formatDay(unixTimestamp) {
  const date = new Date(unixTimestamp * 1000);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

// ===== SHOW / HIDE HELPERS =====
function showLoader() {
  loader.classList.add('show');
  weatherCard.classList.remove('show');
  forecastSection.classList.remove('show');
  errorBox.classList.remove('show');
}

function hideLoader() {
  loader.classList.remove('show');
}

function showError(msg) {
  hideLoader();
  errorMsg.textContent = msg;
  errorBox.classList.add('show');
  weatherCard.classList.remove('show');
  forecastSection.classList.remove('show');
}

function hideError() {
  errorBox.classList.remove('show');
}

// ===== CHECK IF API KEY IS SET =====
function isApiKeySet() {
  return API_KEY && API_KEY !== 'YOUR_API_KEY_HERE' && API_KEY.length > 10;
}

// ===== MAIN FETCH WEATHER =====
async function fetchWeather(city) {
  if (!city.trim()) return;

  // Hide notice once searching
  apiNotice.style.display = 'none';
  hideError();
  showLoader();

  // Check if API key is configured
  if (!isApiKeySet()) {
    hideLoader();
    showError("No API key set! Please add your free OpenWeatherMap API key in script.js to get live weather.");
    apiNotice.style.display = 'block';
    return;
  }

  try {
    // Fetch current weather
    const res = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) {
      if (res.status === 404) {
        showError(`City "${city}" not found. Try a different spelling.`);
      } else if (res.status === 401) {
        showError('Invalid API key. Please check your OpenWeatherMap API key in script.js');
        apiNotice.style.display = 'block';
      } else {
        showError('Something went wrong. Please try again.');
      }
      return;
    }

    const data = await res.json();
    renderWeather(data);

    // Fetch 5-day forecast
    const forecastRes = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (forecastRes.ok) {
      const forecastData = await forecastRes.json();
      renderForecast(forecastData);
    }

  } catch (err) {
    showError('Network error. Please check your internet connection.');
    console.error(err);
  }
}

// ===== RENDER CURRENT WEATHER =====
function renderWeather(data) {
  hideLoader();

  const {
    name,
    sys: { country, sunrise, sunset },
    weather: [{ main: condition, description }],
    main: { temp, feels_like, humidity, pressure },
    wind: { speed },
    visibility,
    dt,
    timezone
  } = data;

  // Check if it's night time at that location
  const localTime = dt + timezone;
  const localSunrise = sunrise + timezone;
  const localSunset = sunset + timezone;
  const isNight = localTime < localSunrise || localTime > localSunset;

  // Update background
  const bgClass = getWeatherBgClass(condition, isNight);
  document.body.className = bgClass;

  // Fill in data
  document.getElementById('cityName').textContent = name;
  document.getElementById('countryName').textContent = `${country} · ${condition}`;
  document.getElementById('dateTime').textContent = formatDate(dt, timezone) + ' · ' + formatTime(dt, timezone);
  document.getElementById('weatherIconBig').textContent = getWeatherEmoji(condition);
  document.getElementById('temperature').textContent = Math.round(temp) + '°C';
  document.getElementById('weatherDesc').textContent = description;
  document.getElementById('feelsLike').textContent = Math.round(feels_like) + '°C';
  document.getElementById('humidity').textContent = humidity + '%';
  document.getElementById('windSpeed').textContent = Math.round(speed * 3.6) + ' km/h';
  document.getElementById('visibility').textContent = (visibility / 1000).toFixed(1) + ' km';
  document.getElementById('pressure').textContent = pressure + ' hPa';
  document.getElementById('sunrise').textContent = formatTime(sunrise, timezone);
  document.getElementById('sunset').textContent = formatTime(sunset, timezone);

  weatherCard.classList.add('show');
}

// ===== RENDER 5-DAY FORECAST =====
function renderForecast(data) {
  const forecastGrid = document.getElementById('forecastGrid');
  forecastGrid.innerHTML = '';

  // Get one reading per day (noon, 12:00:00)
  const daily = {};
  data.list.forEach(item => {
    const day = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
    // Take only the midday reading for each day
    if (!daily[day]) {
      daily[day] = item;
    }
  });

  // Show up to 5 days
  const days = Object.values(daily).slice(0, 5);

  days.forEach(item => {
    const { dt, weather: [{ main: cond, description: desc }], main: { temp } } = item;
    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `
      <span class="forecast-day">${formatDay(dt)}</span>
      <span class="forecast-icon">${getWeatherEmoji(cond)}</span>
      <span class="forecast-temp">${Math.round(temp)}°C</span>
      <span class="forecast-desc">${desc}</span>
    `;
    forecastGrid.appendChild(card);
  });

  forecastSection.classList.add('show');
}

// ===== DEMO MODE (no API key) =====
function showDemoData() {
  // Shows a sample city so the UI doesn't look empty
  document.getElementById('cityName').textContent = 'Mumbai';
  document.getElementById('countryName').textContent = 'IN · Clouds';
  document.getElementById('dateTime').textContent = 'Sunday, 6 July · 11:30';
  document.getElementById('weatherIconBig').textContent = '⛅';
  document.getElementById('temperature').textContent = '31°C';
  document.getElementById('weatherDesc').textContent = 'scattered clouds';
  document.getElementById('feelsLike').textContent = '35°C';
  document.getElementById('humidity').textContent = '78%';
  document.getElementById('windSpeed').textContent = '18 km/h';
  document.getElementById('visibility').textContent = '6.0 km';
  document.getElementById('pressure').textContent = '1008 hPa';
  document.getElementById('sunrise').textContent = '06:05';
  document.getElementById('sunset').textContent = '19:22';
  document.body.className = 'weather-clouds';
  weatherCard.classList.add('show');

  // Demo forecast
  const forecastGrid = document.getElementById('forecastGrid');
  forecastGrid.innerHTML = '';
  const demoForecast = [
    { day: 'Mon', emoji: '🌧️', temp: '29°C', desc: 'light rain' },
    { day: 'Tue', emoji: '⛈️', temp: '27°C', desc: 'thunderstorm' },
    { day: 'Wed', emoji: '🌦️', temp: '30°C', desc: 'drizzle' },
    { day: 'Thu', emoji: '⛅', temp: '32°C', desc: 'few clouds' },
    { day: 'Fri', emoji: '☀️', temp: '34°C', desc: 'clear sky' },
  ];
  demoForecast.forEach(f => {
    const card = document.createElement('div');
    card.classList.add('forecast-card');
    card.innerHTML = `
      <span class="forecast-day">${f.day}</span>
      <span class="forecast-icon">${f.emoji}</span>
      <span class="forecast-temp">${f.temp}</span>
      <span class="forecast-desc">${f.desc}</span>
    `;
    forecastGrid.appendChild(card);
  });
  forecastSection.classList.add('show');
}

// ===== EVENT LISTENERS =====
searchBtn.addEventListener('click', () => {
  fetchWeather(cityInput.value);
});

cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') fetchWeather(cityInput.value);
});

// Popular city tags
document.querySelectorAll('.city-tag').forEach(btn => {
  btn.addEventListener('click', () => {
    cityInput.value = btn.dataset.city;
    fetchWeather(btn.dataset.city);
  });
});

// ===== ON LOAD =====
window.addEventListener('load', () => {
  if (!isApiKeySet()) {
    // Show demo data so app doesn't look empty
    showDemoData();
  } else {
    // Load default city
    fetchWeather('Mumbai');
  }
});
