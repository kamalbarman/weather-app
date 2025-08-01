import React, { useState } from 'react';
import './App.css';

import Header from './Components/Header';
import CurrentWeather from './Components/CurrentWeather';
import ForecastTabs from './Components/ForecastTabs';
import AirQualityCard from './Components/AirQualityCard';
import Footer from './Components/Footer';
import Toast from './Components/Toast';



const getWeatherClass = (data) => {
  if (!data || !data.current) return '';
  const condition = data.current.weather[0].main.toLowerCase();

  if (condition.includes('clear')) return 'clear-sky';
  if (condition.includes('cloud')) return 'clouds';
  if (condition.includes('rain')) return 'rain';
  if (condition.includes('thunderstorm')) return 'thunderstorm';
  if (condition.includes('snow')) return 'snow';

  return '';
};


const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [airQuality, setAirQuality] = useState(null);
  const [coords, setCoords] = useState(null);

  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

  const fetchWeather = async (city) => {
    setLoading(true);
    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
      );
      if (!currentRes.ok) throw new Error('City not found');
      const current = await currentRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );
      const forecast = await forecastRes.json();

      const daily = forecast.list.reduce((acc, item) => {
        const date = item.dt_txt.split(' ')[0];
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
      }, {});

      const dailySummaries = Object.keys(daily).slice(0, 5).map((date) => {
        const dayData = daily[date];
        const temps = dayData.map((d) => d.main.temp);
        const min = Math.min(...temps);
        const max = Math.max(...temps);
        const icon = dayData[0].weather[0].icon;
        const description = dayData[0].weather[0].description;
        return { date, min, max, icon, description };
      });

      setWeatherData({
        current,
        forecast: dailySummaries,
        forecastRaw: forecast
      });

      // Air Quality
      const { coord } = current;
      setCoords(coord);
      const airRes = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${coord.lat}&lon=${coord.lon}&appid=${apiKey}`
      );
      const air = await airRes.json();
      setAirQuality(air);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const current = await currentRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const forecast = await forecastRes.json();

      const daily = forecast.list.reduce((acc, item) => {
        const date = item.dt_txt.split(' ')[0];
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
      }, {});

      const dailySummaries = Object.keys(daily).slice(0, 5).map((date) => {
        const dayData = daily[date];
        const temps = dayData.map((d) => d.main.temp);
        const min = Math.min(...temps);
        const max = Math.max(...temps);
        const icon = dayData[0].weather[0].icon;
        const description = dayData[0].weather[0].description;
        return { date, min, max, icon, description };
      });

      setWeatherData({
        current,
        forecast: dailySummaries,
        forecastRaw: forecast
      });

      setCoords({ lat, lon });
      const airRes = await fetch(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`
      );
      const air = await airRes.json();
      setAirQuality(air);
    } catch (error) {
      alert('Could not fetch weather for your location.');
    } finally {
      setLoading(false);
    }
  };

  const backgroundStyle = (data) => {
    if (!data || !data.current) return 'linear-gradient(to bottom, #2c3e50, #4ca1af)';
    const condition = data.current.weather[0].main.toLowerCase();
    switch (condition) {
      case 'clear': return 'linear-gradient(to bottom, #2980b9, #6dd5fa, #ffffff)';
      case 'clouds': return 'linear-gradient(to bottom, #bdc3c7, #2c3e50)';
      case 'rain': return 'linear-gradient(to bottom, #4b79a1, #283e51)';
      case 'snow': return 'linear-gradient(to bottom, #83a4d4, #b6fbff)';
      case 'thunderstorm': return 'linear-gradient(to bottom, #373b44, #4286f4)';
      default: return 'linear-gradient(to bottom, #2c3e50, #4ca1af)';
    }
  };

  return (
    <div className={`app-container ${getWeatherClass(weatherData)}`}>

      <Header onSearch={fetchWeather} />
      <h1 className="app-title">Weather App</h1>

      <div className="app-content">
        {loading && <div className="loader">Loading...</div>}

        {weatherData && (
          <>
            <CurrentWeather weather={weatherData.current} />
            <ForecastTabs
              daily={weatherData.forecast}
              hourly={weatherData.forecastRaw?.list || []}
            />
          <AirQualityCard data={airQuality} coords={coords} weather={weatherData.current} />
            {airQuality && coords && (
              <AirQualityCard data={airQuality} coords={coords} />
            )}
          </>
        )}

        <Toast />
        <Footer />
      </div>
    </div>
  );
};

export default App;
