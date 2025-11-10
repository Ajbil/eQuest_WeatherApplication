import React, { useEffect, useState } from "react";
import CurrentWeather from "./components/CurrentWeather";
import "./styles.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";

export default function App() {
  // basic state manangement using hooks 
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAutoLocation, setIsAutoLocation] = useState(false);

  // Auto-fetch using geolocation on first load  -- but fot this Browser Permission needed 
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          setLoading(true);
          setIsAutoLocation(true); 
          try {
            const res = await fetch(`${API_BASE}/api/weather/search?q=${latitude},${longitude}`);
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Failed to fetch weather");
            setWeather(data);
          } catch (err) {
            console.error(err);
            setError(err.message);
          } finally {
            setLoading(false);
          }
        },
        (err) => {
          console.warn("Geolocation failed:", err.message);
        }
      );
    }
  }, []); // empty dependency array to run only once on mount/ oor when i relaod the app

  // Handle manual city or pincode search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return setError("Please enter a city or PIN code");

    setLoading(true);
    setError(null);
    setIsAutoLocation(false);
    
    try {
      const res = await fetch(`${API_BASE}/api/weather/search?q=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch weather");
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Weather App</h1>
      <form onSubmit={handleSearch} className="search">
        <input
          placeholder="Enter city or PIN code"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" disabled={loading}>Search</button>
      </form>

      {loading && <div className="info">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {weather && !error && !loading && (
        <>
          <CurrentWeather data={weather} />
          {isAutoLocation && (
            <div className="info">📍 Showing weather for your current location</div>
          )}
        </>
    )}
    </div>
  );
}
