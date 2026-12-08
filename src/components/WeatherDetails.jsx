
export default function WeatherDetails({ weather }) {
    if (!weather) {
        return (
            <div className="weather-details">
                <h2>Weather Details</h2>
                <p>No weather data available.</p>
            </div>
        ); // Return no data if weather data is not available
    }

    return (
        <div className="weather-details">
            <h2>Weather Details</h2>
            <div className="weather-detailss">
                <p>Temperature: {weather.temperature_2m}°C</p>
                <p>Feels Like: {weather.apparent_temperature}°C</p>
                <p>Humidity: {weather.relative_humidity_2m}%</p>
                <p>Wind Speed: {weather.wind_speed_10m} km/h</p>
            </div>
        </div>
    )
}
