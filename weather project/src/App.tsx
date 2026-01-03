import { useState } from "react"
import type { WeatherData } from "./components/types/Weather"
import { fetchWeather } from "./components/WeatherService/WeatherService";
import WeatherForm from "./components/WeatherForms/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay/WeatherDisplay";


function App() {
const [weather, setWeather] = useState<WeatherData | null>(null);
const [error, setError] = useState("");
const [isLoading, setIsLoading] = useState<boolean>(false);


const searchWeather = async (city:string) =>{
try{
  setError("");
  setIsLoading(true);

  const data : WeatherData = await fetchWeather(city);
  setWeather(data);

}catch(error){
  setError("Error: " + error)
  setWeather(null);
}finally{
  setIsLoading(false)
}

}

  return (
    
      <div>
        <h1>Weather App</h1>
        <WeatherForm onSearch ={searchWeather} />
        {isLoading && <p>Loading weather data...</p>}
        {error && <p style={{color: "red"}}>{error}</p>}
        {!isLoading && !error && <WeatherDisplay weather ={weather} />}
        

      </div>

    
  )
}

export default App
