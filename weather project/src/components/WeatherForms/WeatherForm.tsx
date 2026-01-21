import React, { useState } from "react"
import styles from './WeatherForms.module.css'

// interface type for weather prop
interface WeatherFormProp {
  onSearch: (city: string) => void
}

const WeatherForm = ({ onSearch }: WeatherFormProp) => {
  // State variables for saving each city
  const [city, setCity] = useState<string>("");

  // Function for handling for handling form submission and city search
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(city);
    setCity("")
  }


  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <label htmlFor="weatherText" className={styles.label}>Enter City:</label>
      <input
        className={styles.input}
        type="text"
        name="weatherText"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        required
      />
      <button className={styles.button} type="submit">Search</button>
    </form>
  )
}


export default WeatherForm