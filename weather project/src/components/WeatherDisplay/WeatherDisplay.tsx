import type { WeatherData } from "../types/Weather"

interface WeatherDisplayProps{
    weather:WeatherData | null; 
}

const WeatherDisplay = ({weather}: WeatherDisplayProps) => {
    if(!weather) return <p>No weather data availiable</p>

  return (
    <div>
       <h1>City: {weather.name}</h1>
       <p>Description: {weather.weather[0].description}</p>
       <p>Temperature: {weather.main.temp}</p>
       <p>Humidity: {weather.main.humidity}</p>
       <p>Wind-Speed: {weather.wind.speed}</p>
    </div>
  )
}

export default WeatherDisplay