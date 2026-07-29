import { useState, useEffect } from "react";

const cities = {
  Peshawar: {
    latitude: 34.0151,
    longitude: 71.5249,
  },
  Islamabad: {
    latitude: 33.6844,
    longitude: 73.0479,
  },
  Lahore: {
    latitude: 31.5204,
    longitude: 74.3587,
  },
};

export default function App() {
  const [city, setCity] = useState("Peshawar");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (selectedCity) => {
    setLoading(true);
    setError("");

    try {
      const { latitude, longitude } = cities[selectedCity];

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather.");
      }

      const data = await response.json();

      setWeather(data.current_weather);
      setCity(selectedCity);
    } catch (err) {
      setError("Unable to load weather data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather("Peshawar");
  }, []);

  return (
    <div className="container">

      <div className="weather-card">

        <h1>React Weather App</h1>

        <div className="buttons">
          {Object.keys(cities).map((item) => (
            <button
              key={item}
              disabled={loading}
              onClick={() => fetchWeather(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading && <h3>Loading weather data...</h3>}

        {error && <p className="error">{error}</p>}

        {!loading && weather && (
          <div className="weather-info">

            <h2>{city}</h2>

            <p>
              <strong>Temperature:</strong>{" "}
              {weather.temperature} °C
            </p>

            <p>
              <strong>Wind Speed:</strong>{" "}
              {weather.windspeed} km/h
            </p>

            <p>
              <strong>Wind Direction:</strong>{" "}
              {weather.winddirection}°
            </p>

            <p>
              <strong>Weather Code:</strong>{" "}
              {weather.weathercode}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {weather.time}
            </p>

          </div>
        )}

      </div>

    </div>
  );
}