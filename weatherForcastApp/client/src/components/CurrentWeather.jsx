import React from "react";

export default function CurrentWeather({ data }) {
  const { location, current } = data;

  return (
    <div className="card current">
      <h2>
        {location.name} {location.country ? `(${location.country})` : ""}
      </h2>

      <div className="temp">
        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${current.icon}@2x.png`}
          alt="icon"
        />
        {current.temperature != null ? `${Math.round(current.temperature)}°C` : "—"}
      </div>

      <div className="meta">
        <div style={{ textTransform: "capitalize" }}>{current.weather || "—"}</div>
        <div>Feels like: {Math.round(current.feels_like)}°C</div>
        <div>Humidity: {current.humidity}%</div>
        <div>Pressure: {current.pressure} hPa</div>
        <div>Wind: {current.wind_speed} m/s</div>
      </div>
    </div>
  );
}
