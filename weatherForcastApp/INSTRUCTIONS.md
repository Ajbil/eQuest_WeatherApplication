🌦️ Weather Forecast Application

A full-stack weather application built using Node.js (Express) for backend and React (Vite) for frontend.
The app fetches real-time weather data from OpenWeatherMap API, displays the current conditions, and automatically detects the user’s location.
When loaded for first time, it automatically fetched user current location (if allowed by browser) and shows the weather details.

🧩 Project Overview

* Backend: Node.js + Express
* Frontend: React (Vite)
* API Used: OpenWeatherMap (free tier)

Features:
1. Fetch weather by city name or PIN code
2. Automatically detect user location (geolocation API)
3. Display temperature, humidity, pressure, wind speed, etc.
4. Graceful error handling and rate limit protection
5. Simple, responsive UI

----------------------------------------------------------------------------------------------------------------------------------------------------

🛠️ Setup Instructions

🧱 1. Clone the Repository
-- git clone https://github.com/<your-username>/weatherForcastApp.git
-- cd weatherForcastApp


⚙️ 2. Backend Setup (Server)

-- cd server
-- npm install


⚙️ 3. Create a .env file in server/:

PORT=3000
OPENWEATHER_API_KEY=<your_openweather_api_key>
CACHE_TTL_SECONDS=60
DEFAULT_ZIP_COUNTRY=IN


⚙️ 4.Start the backend:

npm run dev


Output in console: 

✅ Server runs on http://localhost:3000

----------------------------------------------------------------------------------------------------------------------------------------------------------

💻 3. Frontend Setup (Client)

In a new terminal:

-- cd client
-- npm install


Create a .env file in client/:

VITE_API_BASE=http://localhost:3000


Start the frontend:

npm run dev


Output:
✅ App runs on http://localhost:5173

----------------------------------------------------------------------------------------------------------------------------------------------------


📡 API Documentation

Request type: 
GET /api/weather/search?q=<city_or_pin_or_lat,lon>

example requests:
/api/weather/search?q=Delhi
/api/weather/search?q=560001
/api/weather/search?q=28.61,77.20

example response:
{"location":{"name":"Parliament House, Delhi","country":"IN","lat":28.6145,"lon":77.1994},
"current":{"temperature":15.03,"feels_like":14.73,"humidity":82,"pressure":1015,"wind_speed":0,"weather":"mist","icon":"50n"}}



-----------------------------------------------------------------------------------------------------------------------------------------------------\\

👨‍💻 Developed by

Arihant Jain
Backend Engineer Assignment – Equest Solutions
📍 India