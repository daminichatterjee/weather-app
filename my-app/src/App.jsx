import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    const apiKey = "YOUR_API_KEY"; // apna OpenWeather API key yaha dalna
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        alert("City not found!");
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div className="app">
      <div className="weather-box">
        <h1 className="title">🌤 Weather App</h1>
        
        <div className="input-container">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>Get Weather</button>
        </div>

        {weather && weather.main ? (
          <div className="weather-info">
            <h2>{weather.name}</h2>
            <p>🌡 Temperature: {weather.main.temp} °C</p>
            <p>☁ Condition: {weather.weather[0].description}</p>
            <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default App;