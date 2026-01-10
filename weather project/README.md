# Weather App 🌤️

## Description
A responsive Weather application built with React and TypeScript.  
The app allows users to search for any city and view its current weather conditions using the OpenWeather API.  
It demonstrates state management, asynchronous API fetching, clean component structure, and dynamic UI using React Icons.

## Features
- Search for any city to get current weather  
- Display temperature, weather conditions, and location  
- Show corresponding **React Icons** for each weather condition  
- Loading indicator while fetching data  
- Error handling for invalid cities or API issues  
- Clean, responsive, and user-friendly interface

## Technologies Used
- React  
- TypeScript  
- CSS  
- OpenWeather API  
- React Hooks (useState, useEffect)  
- React Icons  

## Project Structure
- Components separated by functionality (Search, Weather Display, Loader)  
- State management handled using React hooks  
- API calls and side effects handled cleanly with useEffect or React Query  
- Icons mapped dynamically to weather conditions  

## Installation & Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/coderacle2901/weather-app.git
   ```
2. Navigate into the project directory:
   ```bash
   cd weather-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file and add your OpenWeather API key:
   ```env
   REACT_APP_API_KEY=your_api_key_here
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Usage
- Enter a city name in the search bar  
- View the current weather for the city  
- See weather conditions represented by React Icons  
- Loading state is shown while fetching data  
- Errors are handled gracefully

## Author
Rapheal Miracle  
Frontend Developer  
GitHub: https://github.com/coderacle2901

