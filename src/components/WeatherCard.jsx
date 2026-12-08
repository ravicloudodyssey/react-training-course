
function getWeatherCondition(code) {
    if (code === 0) return 'Clear Sky';
    if (code === 1) return 'Mainly Clear';
    if ([2, 3].includes(code)) return 'Cloudy';
    if ([45, 48].includes(code)) return 'Fog';
    if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
    if ([61, 63, 65, 66, 67].includes(code)) return 'Rain';
    if ([71, 73, 75, 77].includes(code)) return 'Snow';
    if ([80, 81, 82].includes(code)) return 'Rain Showers';
    if ([85, 86].includes(code)) return 'Snow Showers';
    if ([95, 96, 97, 99].includes(code)) return 'Thunderstorm';

    return 'Unknown Condition';
}

function getWeatherIcon(code) {
    if (code === 0) return '☀️';

    if ([1, 2, 3].includes(code)) return '🌤️';

    if ([45, 48].includes(code)) return '🌫️';

    if ([51, 53, 55, 56, 57].includes(code)) return '🌦️';

    if ([61, 63, 65, 66, 67].includes(code)) return '🌧️';

    if ([71, 73, 75, 77].includes(code)) return '❄️';

    if ([80, 81, 82].includes(code)) return '🌧️';

    if ([85, 86].includes(code)) return '🌨️';

    if ([95, 96, 99].includes(code)) return '⛈️';

    return '🌡️';
}

export default function WeatherCard({ weather, city }) {

    if (!weather) {
        return null; // Return null if weather data is not available
    }

    const condition = getWeatherCondition(weather.weather_code);

    return (
        <div className="weather-card">

            <h2>{city}</h2>

            <h1>{getWeatherIcon(weather.weather_code)}</h1>

            <h1>{weather.temperature_2m}°C</h1>

            <h3>{condition}</h3>

            <div className="weather-details">

                <p>
                    Feels Like: {weather.apparent_temperature}°C
                </p>

                <p>
                    Humidity: {weather.relative_humidity_2m}%
                </p>

                <p>
                    Wind Speed: {weather.wind_speed_10m} km/h
                </p>

            </div>

        </div>
    );
}
