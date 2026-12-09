import { useState, useEffect } from "react";

import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import WeatherDetails from "../components/WeatherDetails";

export default function WeatherApp() {
    const [location, setLocation] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (location) {
            document.title = `Weather in ${location.name}`;
        }
        else {
            document.title = 'Weather Forecast';
        }
    }, [location]);

    return (
        <div className="weather">
            <div className="weather-app">
                <h1>Weather Forecast</h1>
                <p className="subtitle">Discover the weather in your city</p>

                <SearchBar
                    setLocation={setLocation}
                    setWeather={setWeather}
                    setLoading={setLoading}
                    setError={setError}
                    loading={loading}
                />

                {loading && <p>Fetching weather...</p>}

                {error && <p className="error-message">{error}</p>}

                {!loading && !error && weather && (
                    <WeatherCard
                        weather={weather}
                        city={location?.name}
                    />
                )}

                <WeatherDetails
                    weather={weather} />

            </div>
        </div>
    )
}
