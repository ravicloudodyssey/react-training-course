import { useState } from "react";

export default function SearchBar({ setLocation, setWeather, setLoading, setError, loading }) {

    const [city, setCity] = useState(''); // State to hold the city name input by the user


    const handleSearch = async () => {

        if (!city.trim()) {
            alert('Please enter a city name'); // Alert if the input is empty or only whitespace
            return;
        }

        setLoading(true);
        setError('');
        setWeather(null);
        setLocation(null);

        try {
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`);

            if (!response.ok) {
                throw new Error('Failed to fetch geocoding data'); // Throw an error if the response is not OK
            }

            const data = await response.json();
            // console.log('Geocoding API Response:', data); // Log the response from the geocoding API

            // if (!data.results || data.results.length === 0) {
            //     alert('City not found. Please try again.'); // Alert if no results are found for the entered city
            //     return;
            // }

            const cityData = data.results[0]; // Get the first result from the API response

            setLocation(cityData);

            const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`);
            if (!weatherResponse.ok) {
                throw new Error('Failed to fetch weather data'); // Throw an error if the response is not OK
            }

            const weatherData = await weatherResponse.json();
            setWeather(weatherData.current);

            // to check the response from the weather API and log it to the console :
            // console.log('Weather API Response:', weatherData.current); // Log the response from the weather API
            // console.log('temperature_2m:', weatherData.current.temperature_2m); // Log the temperature data
            // console.log('Selected City Data:', cityData); // Log the selected city data
            // console.log('City Name:', cityData.name); // Log the name of the selected city
            // console.log('Latitude:', cityData.latitude); // Log the latitude of the selected city
            // console.log('Longitude:', cityData.longitude); // Log the longitude of the selected city

        } catch (error) {
            // console.error('Error fetching geocoding data:', error); // Log any errors that occur during the fetch
            setError('An error occurred while fetching data. Please try again later.'); // Set an error message if the fetch fails
            setWeather(null);
            setLocation(null);
        } finally {
            setLoading(false); // Set loading to false after the fetch is complete, regardless of success or failure
        }

    }

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search/Enter City Name..."
                value={city}
                onChange={(e) => setCity(e.target.value)} />

            <button onClick={handleSearch} disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
            </button>

            <button onClick={() => {
                setCity(''); // Clear the input field
                setLocation(null);
                setWeather(null); // Clear the weather data
                setError(''); // Clear any error messages
            }}
                disabled={loading}
            >Clear</button>
        </div>
    )
}
