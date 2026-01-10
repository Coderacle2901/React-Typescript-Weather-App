import type { WeatherData } from "../types/Weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const url = "https://api.openweathermap.org/data/2.5/weather";

export const fetchWeather = async (city: string): Promise<WeatherData> => {
    const response = await fetch(`${url}?q=${city}&units=metric&appid=${API_KEY}`);
    if (!response.ok) {
        throw new Error("City not found")
    }
    const data: WeatherData = await response.json()
    return data;
}
