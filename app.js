/* ============================================
   AETHER WEATHER — app.js
   Real-time weather using OpenWeatherMap API
   ============================================ */

// ─────────────────────────────────────────────
// 🔑  CONFIGURATION — paste your API key here
// ─────────────────────────────────────────────
const API_KEY = '0ed86a8447b443a797ee649dd01184a6'; // <-- Replace with your key
const BASE    = 'https://api.openweathermap.org/data/2.5';

// ─────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────
let currentTempC   = null;    // stored in Celsius
let currentUnit    = 'C';
let forecastData   = [];      // raw forecast items (one per day)

// ─────────────────────────────────────────────
// DOM REFS
// ─────────────────────────────────────────────
const cityInput     = document.getElementById('cityInput');
const searchBtn     = document.getElementById('searchBtn');
const errorMsg      = document.getElementById('errorMsg');
const weatherDisplay= document.getElementById('weatherDisplay');
const loader        = document.getElementById('loader');
const landingHint   = document.getElementById('landingHint');
const celsiusBtn    = document.getElementById('celsiusBtn');
const fahrenheitBtn = document.getElementById('fahrenheitBtn');

// ─────────────────────────────────────────────
// EVENTS
// ─────────────────────────────────────────────
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleSearch(); });
celsiusBtn.addEventListener('click', () => switchUnit('C'));
fahrenheitBtn.addEventListener('click', () => switchUnit('F'));

// ─────────────────────────────────────────────
// SEARCH HANDLER
// ─────────────────────────────────────────────
async function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) return;

  showLoader();
  hideError();

  try {
    const [weather, forecast] = await Promise.all([
      fetchWeather(city),
      fetchForecast(city)
    ]);
    renderWeather(weather);
    renderForecast(forecast);
    showWeather();
  } catch (err) {
    showError(err.message || 'Could not fetch weather. Check city name.');
    hideWeather();
  } finally {
    hideLoader();
  }
}

// ─────────────────────────────────────────────
// API CALLS
// ─────────────────────────────────────────────
async function fetchWeather(city) {
  const url = `${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  const res  = await fetch(url);
  if (!res.ok) {
    if (res.status === 404) throw new Error(`City "${city}" not found.`);
    if (res.status === 401) throw new Error('Invalid API key. Check config.js');
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

async function fetchForecast(city) {
  const url = `${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&cnt=40`;
  const res  = await fetch(url);
  if (!res.ok) throw new Error(`Forecast error: ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────
// RENDER MAIN WEATHER
// ─────────────────────────────────────────────
function renderWeather(data) {
  currentTempC = data.main.temp;
  currentUnit  = 'C';

  // Location & date
  document.getElementById('cityName').textContent    = data.name;
  document.getElementById('countryName').textContent = getCountryName(data.sys.country);

  const now = new Date();
  document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });
  document.getElementById('currentTime').textContent = now.toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit' });

  // Temperature
  updateTempDisplay();

  // Weather description & icon
  const w = data.weather[0];
  document.getElementById('weatherDesc').textContent = w.description;
  document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${w.icon}@2x.png`;
  document.getElementById('weatherIcon').alt = w.description;

  // Feels like / max / min
  document.getElementById('feelsLike').textContent = formatTemp(data.main.feels_like, currentUnit);
  document.getElementById('tempMax').textContent   = formatTemp(data.main.temp_max, currentUnit);
  document.getElementById('tempMin').textContent   = formatTemp(data.main.temp_min, currentUnit);

  // Stats
  const humidity   = data.main.humidity;
  const windKmh    = Math.round(data.wind.speed * 3.6);
  const visKm      = (data.visibility / 1000).toFixed(1);
  const pressure   = data.main.pressure;

  document.getElementById('humidity').textContent  = `${humidity}%`;
  document.getElementById('windSpeed').textContent = `${windKmh} km/h`;
  document.getElementById('visibility').textContent= `${visKm} km`;
  document.getElementById('pressure').textContent  = `${pressure} hPa`;

  // Progress bars
  setBar('humidityBar',   humidity);               // 0-100 directly
  setBar('windBar',       Math.min(windKmh, 120) / 120 * 100);
  setBar('visibilityBar', Math.min(parseFloat(visKm), 10) / 10 * 100);
  setBar('pressureBar',   ((pressure - 950) / (1060 - 950)) * 100);

  // Sunrise / sunset
  document.getElementById('sunrise').textContent = formatUnixTime(data.sys.sunrise);
  document.getElementById('sunset').textContent  = formatUnixTime(data.sys.sunset);

  // Sync unit buttons
  setUnitButtons(currentUnit);
}

// ─────────────────────────────────────────────
// RENDER FORECAST
// ─────────────────────────────────────────────
function renderForecast(data) {
  // Get one reading per day (noon), skip today
  const todayStr = new Date().toDateString();
  const dayMap   = {};

  data.list.forEach(item => {
    const d = new Date(item.dt * 1000);
    const key = d.toDateString();
    if (key === todayStr) return;
    const hour = d.getHours();
    // prefer ~12:00 reading
    if (!dayMap[key] || Math.abs(hour - 12) < Math.abs(new Date(dayMap[key].dt * 1000).getHours() - 12)) {
      dayMap[key] = item;
    }
  });

  forecastData = Object.values(dayMap).slice(0, 5);

  const container = document.getElementById('forecastCards');
  container.innerHTML = '';

  forecastData.forEach(item => {
    const d    = new Date(item.dt * 1000);
    const day  = d.toLocaleDateString('en-US', { weekday: 'short' });
    const icon = item.weather[0].icon;
    const desc = item.weather[0].description;
    const temp = formatTemp(item.main.temp, 'C');

    const card = document.createElement('div');
    card.className = 'forecast-card';
    card.innerHTML = `
      <div class="fc-day">${day}</div>
      <div class="fc-icon"><img src="https://openweathermap.org/img/wn/${icon}.png" alt="${desc}"/></div>
      <div class="fc-temp">${temp}</div>
      <div class="fc-desc">${desc}</div>
    `;
    container.appendChild(card);
  });
}

// ─────────────────────────────────────────────
// UNIT TOGGLE
// ─────────────────────────────────────────────
function switchUnit(unit) {
  if (currentUnit === unit) return;
  currentUnit = unit;
  setUnitButtons(unit);
  updateTempDisplay();
  // Update feel/max/min
  if (currentTempC !== null) {
    // we need to re-read from stored raw C values
    updateTempDisplay();
  }
}

function updateTempDisplay() {
  if (currentTempC === null) return;
  document.getElementById('tempValue').textContent = formatTempValue(currentTempC, currentUnit);
}

function setUnitButtons(unit) {
  celsiusBtn.classList.toggle('active',     unit === 'C');
  fahrenheitBtn.classList.toggle('active',  unit === 'F');
}

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
function formatTempValue(tempC, unit) {
  return unit === 'C' ? `${Math.round(tempC)}°C` : `${Math.round(tempC * 9/5 + 32)}°F`;
}

function formatTemp(tempC, unit) {
  return unit === 'C' ? `${Math.round(tempC)}°C` : `${Math.round(tempC * 9/5 + 32)}°F`;
}

function formatUnixTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function setBar(id, pct) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, 300);
}

function getCountryName(code) {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code;
  } catch { return code; }
}

// ─────────────────────────────────────────────
// UI STATE
// ─────────────────────────────────────────────
function showLoader()   { loader.classList.remove('hidden'); landingHint.classList.add('hidden'); }
function hideLoader()   { loader.classList.add('hidden'); }
function showWeather()  { weatherDisplay.classList.remove('hidden'); }
function hideWeather()  { weatherDisplay.classList.add('hidden'); }
function showError(msg) { errorMsg.textContent = msg; errorMsg.classList.remove('hidden'); }
function hideError()    { errorMsg.classList.add('hidden'); }

// ─────────────────────────────────────────────
// LIVE CLOCK
// ─────────────────────────────────────────────
setInterval(() => {
  const el = document.getElementById('currentTime');
  if (el && !weatherDisplay.classList.contains('hidden')) {
    el.textContent = new Date().toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit' });
  }
}, 10000);