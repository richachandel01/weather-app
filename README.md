# ⬡ Aether Weather App

A real-world, production-grade weather app built with **vanilla HTML, CSS & JavaScript** using the **OpenWeatherMap API**.

---

## ✨ Features

- 🔍 Live city search
- 🌡️ Current temperature with °C / °F toggle
- 💧 Humidity, wind, visibility, pressure (with animated progress bars)
- 🌅 Sunrise & sunset times
- 📅 5-day forecast
- ⚡ Smooth animations and responsive design

---

## 🚀 Getting Started

### Step 1 — Get a Free API Key

1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Click **Sign Up** (free)
3. After logging in, go to **API Keys** in your dashboard
4. Copy your key (it activates within ~10 minutes)

---

### Step 2 — Add Your API Key

Open `app.js` and replace line 10:

```js
const API_KEY = 'YOUR_API_KEY_HERE'; // ← paste key here
```

---

## 🖥️ Run in VS Code

### Option A — Using Live Server (Recommended)

1. Open VS Code
2. Install the **Live Server** extension:
   - Click Extensions icon (or press `Ctrl+Shift+X`)
   - Search `Live Server` by Ritwick Dey → Install
3. Open the `weather-app` folder in VS Code:
   ```
   File → Open Folder → select weather-app
   ```
4. Right-click `index.html` → **"Open with Live Server"**
5. Browser opens automatically at `http://127.0.0.1:5500`

### Option B — Using Python (no extensions)

```bash
cd weather-app
python -m http.server 3000
# Visit http://localhost:3000
```

---

## 📤 Push to GitHub

### First time setup

```bash
# 1. Install Git if you haven't: https://git-scm.com

# 2. Initialize repo inside the folder
cd weather-app
git init

# 3. Stage all files
git add .

# 4. First commit
git commit -m "feat: initial weather app"

# 5. Create a new repo on GitHub.com (don't init with README)

# 6. Link local repo to GitHub (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/weather-app.git

# 7. Push
git branch -M main
git push -u origin main
```

### After making changes

```bash
git add .
git commit -m "your message"
git push
```

---

## 🌐 Deploy for Free (Optional)

**Netlify** (easiest):
1. Go to [netlify.com](https://netlify.com) → Log in with GitHub
2. "Add new site" → "Import from Git" → pick your repo
3. Click Deploy — done! You get a live URL instantly.

**GitHub Pages:**
1. Go to your repo → Settings → Pages
2. Source: `Deploy from a branch` → select `main` → Save
3. Your site is live at `https://YOUR_USERNAME.github.io/weather-app`

---

## 📁 Project Structure

```
weather-app/
├── index.html    # App structure & layout
├── style.css     # All styling (dark theme, animations)
├── app.js        # All JavaScript logic + API calls
└── README.md     # This file
```

---

## ⚠️ Common Issues

| Problem | Fix |
|---|---|
| "Invalid API key" |
| API key not working | New keys take ~10 min to activate |
| CORS error | Open via Live Server, not by double-clicking the HTML file |
| City not found | Try with country, e.g. `London, UK` |

---

To View Demo -> https://aether-weather-app-netlify.netlify.app/

Made with ❤️ using OpenWeatherMap API