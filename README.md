# ⬡ Aether Weather App

> A real-world, production-grade weather app built with **vanilla HTML, CSS & JavaScript** using the **OpenWeatherMap API**.

🔗 **Live Demo → [aether-weather-app-netlify.netlify.app](https://aether-weather-app-netlify.netlify.app/)**

---

## ✨ Features

- 🔍 Live city search with error handling
- 🌡️ Current temperature with **°C / °F toggle**
- 💧 Humidity, wind speed, visibility & pressure with animated progress bars
- 🌅 Sunrise & sunset times
- 📅 5-day weather forecast
- ⚡ Smooth animations and fully responsive design
- 🌙 Dark theme UI


---

## 🚀 Getting Started

### Step 1 — Get a Free API Key

1. Go to [openweathermap.org/api](https://openweathermap.org/api) and **Sign Up** (free)
2. After logging in, go to **API Keys** in your dashboard
3. Copy your key — it activates within ~10 minutes

### Step 2 — Add Your API Key

Open `app.js` and on line 10, replace:

```js
const API_KEY = 'YOUR_API_KEY_HERE';
```

with your actual key.

### Step 3 — Run Locally

**Using VS Code Live Server (Recommended):**

1. Install the **Live Server** extension in VS Code (`Ctrl+Shift+X` → search "Live Server")
2. Right-click `index.html` → **"Open with Live Server"**
3. App opens at `http://127.0.0.1:5500`

**Using Python:**
```bash
python -m http.server 3000
# Visit http://localhost:3000
```

---

## 📤 Push to GitHub

```bash
git init
git add .
git commit -m "feat: initial weather app"
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git
git branch -M main
git push -u origin main
```

**After making changes:**
```bash
git add .
git commit -m "your message"
git push
```

---

## 🌐 Deployment

**Netlify (recommended):**
1. Go to [netlify.com](https://netlify.com) → Log in with GitHub
2. "Add new site" → "Import from Git" → select your repo
3. Click **Deploy** — live URL in under 60 seconds ✅

**GitHub Pages:**
1. Repo → Settings → Pages
2. Source: `Deploy from a branch` → select `main` → Save
3. Live at `https://YOUR_USERNAME.github.io/weather-app`

---

## 📁 Project Structure

```
weather-app/
├── index.html    # App layout & structure
├── style.css     # Dark theme, animations, responsive design
├── app.js        # JavaScript logic + OpenWeatherMap API calls
└── README.md     # Documentation
```

---

## ⚠️ Common Issues

| Problem | Fix |
|---|---|
| "Invalid API key" | Make sure you replaced `YOUR_API_KEY_HERE` in `app.js` |
| API key not working | New keys take ~10–15 min to activate |
| CORS error | Open via Live Server, not by double-clicking the HTML file |
| City not found | Try with country code, e.g. `London, UK` |

---

Made with ❤️ by [richachandel01](https://github.com/richachandel01)