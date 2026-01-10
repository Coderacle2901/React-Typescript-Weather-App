import { useEffect, useState } from "react"
import type { WeatherData } from "./components/types/Weather"
import { fetchWeather } from "./components/WeatherService/WeatherService";
import WeatherForm from "./components/WeatherForms/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay/WeatherDisplay";
import styles from './App.module.css'


function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);

  // functions that handles weather searches
  const searchWeather = async (city: string) => {
    try {
      setError("");
      setIsLoading(true);
      setVisible(false)
      const data: WeatherData = await fetchWeather(city);
      setWeather(data);
    } catch (error) {
      setError("Error: " + error)
      setWeather(null);
    } finally {
      setIsLoading(false)
    }
  }

  //useEffect for handling weather display animation
  useEffect(() => {
    if (weather) {
      setVisible(true) //triggers the visible class in the weather display css style
    } else {
      setVisible(false) // disables the visible class in the weather display css style
    }
  }, [weather])


  return (
    <div>
      <h1>Weather App</h1>
      <WeatherForm onSearch={searchWeather} />
      {isLoading && <div className={styles.spinner}></div>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!isLoading && !error && <WeatherDisplay fadeIn={visible} weather={weather} />}
    </div>
  )
}

export default App
