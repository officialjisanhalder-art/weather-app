<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=4facfe,00f2fe&height=200&section=header&text=WeatherNow&fontSize=50&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Real-time%20weather%20for%20any%20city%20on%20Earth%20🌍&descAlignY=60&descAlign=50" width="100%"/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Click_Here-4facfe?style=for-the-badge)](https://officialjisanhalder-art.github.io/weather-app/)
&nbsp;
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OpenWeather](https://img.shields.io/badge/OpenWeatherMap_API-orange?style=for-the-badge&logo=openweathermap&logoColor=white)

</div>

---

<div align="center">

```
  ██╗    ██╗███████╗ █████╗ ████████╗██╗  ██╗███████╗██████╗ 
  ██║    ██║██╔════╝██╔══██╗╚══██╔══╝██║  ██║██╔════╝██╔══██╗
  ██║ █╗ ██║█████╗  ███████║   ██║   ███████║█████╗  ██████╔╝
  ██║███╗██║██╔══╝  ██╔══██║   ██║   ██╔══██║██╔══╝  ██╔══██╗
  ╚███╔███╔╝███████╗██║  ██║   ██║   ██║  ██║███████╗██║  ██║
   ╚══╝╚══╝ ╚══════╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
```

*Type a city. Get the weather. That simple.* ☀️🌧️❄️

</div>

---

## ✨ Features

```yaml
live_weather:
  - Real-time temperature (°C)
  - Weather condition with emoji icons
  - Feels like temperature
  - Humidity, Wind speed, Visibility, Pressure
  - Sunrise & Sunset times

forecast:
  - 5-day weather forecast
  - Daily temperature + condition

design:
  - Dynamic background changes with weather
  - Glassmorphism dark UI
  - Animated floating blobs
  - Smooth transitions

search:
  - Search any city in the world
  - Quick-select popular cities
  - Enter key support
```

---

## 🎨 Dynamic Backgrounds

| Weather | Background |
|---------|-----------|
| ☀️ Clear | Warm orange-yellow gradient |
| ⛅ Cloudy | Dark grey-blue gradient |
| 🌧️ Rain | Deep ocean blue |
| ⛈️ Thunder | Dark purple-black |
| ❄️ Snow | Soft white-blue |
| 🌫️ Mist | Grey-indigo blend |
| 🌙 Night | Deep cosmic black |

---

## 🚀 Setup (Get Live Weather)

### Step 1 — Get a free API Key
> Go to [openweathermap.org](https://openweathermap.org/api) → Sign Up (Free) → Copy your API key

### Step 2 — Add it to the code
Open `script.js` and find line 16:
```js
// Before
const API_KEY = 'YOUR_API_KEY_HERE';

// After
const API_KEY = 'abc123youractualkey';
```

### Step 3 — Open and enjoy!
```bash
git clone https://github.com/officialjisanhalder-art/weather-app.git
cd weather-app
# Open index.html in browser
```

> **Note**: Without an API key, the app runs in Demo Mode showing sample weather data for Mumbai.

---

## 📡 API Used

| API | Purpose | Cost |
|-----|---------|------|
| [OpenWeatherMap](https://openweathermap.org/api) | Current weather | Free |
| [OpenWeatherMap Forecast](https://openweathermap.org/forecast5) | 5-day forecast | Free |

Free tier allows **60 calls/minute** — more than enough for personal use.

---

## 🛠️ Tech Stack

```
Frontend  →  HTML5 + CSS3 + Vanilla JavaScript
API       →  OpenWeatherMap (REST API + JSON)
Design    →  Glassmorphism + CSS Animations
Deploy    →  GitHub Pages
```

---

## 📂 Project Structure

```
weather-app/
├── index.html    → App structure
├── style.css     → Glassmorphism styles + animations
├── script.js     → API calls + DOM updates
└── README.md     → This file
```

---

## 🔮 Coming Soon

- [ ] GPS-based auto location detection
- [ ] Hourly forecast graph
- [ ] °C / °F toggle
- [ ] Search history
- [ ] Weather alerts

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=4facfe,00f2fe&height=120&section=footer" width="100%"/>

**Made with ❤️ by [Jisan Halder](https://github.com/officialjisanhalder-art)**

⭐ *Drop a star if you found this useful!*

</div>
