import type { WeatherData } from "../types/Weather"
import { FaSun, FaCloud, FaCloudRain, FaSnowflake } from 'react-icons/fa';
import styles from './WeatherDisplay.module.css'

interface WeatherDisplayProps {
    weather: WeatherData | null;
    fadeIn: boolean;

}

const WeatherDisplay = ({ weather, fadeIn }: WeatherDisplayProps) => {
    if (!weather) return <p>No weather data availiable</p>

    function getWeatherIcon(weatherDescription: string) {
        switch (weatherDescription.toLowerCase()) {
            case 'clear':
                return <FaSun size={40} color="#FFC107" />;
            case 'clouds':
                return <FaCloud size={40} color="#90A4AE" />;
            case 'rain':
                return <FaCloudRain size={40} color="#4FC3F7" />;
            case 'snow':
                return <FaSnowflake size={40} color="#B3E5FC" />;
            default:
                return <FaSun size={40} color="#FFC107" />
        }
    }

    return (
        <div>
            <div className={`${styles.weatherText} ${fadeIn ? styles.visible : ''}`}>
                <h1>City: {weather.name}</h1>
                <div>{getWeatherIcon(weather.weather[0].main)}</div>
                <p>Description: {weather.weather[0].description}</p>
                <p>Temperature: {weather.main.temp}</p>
                <p>Humidity: {weather.main.humidity}</p>
                <p>Wind-Speed: {weather.wind.speed}</p>
            </div>
        </div>
    )
}

export default WeatherDisplay