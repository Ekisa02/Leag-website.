const axios = require('axios');

const OPENWEATHER_BASE = 'https://api.openweathermap.org/data/2.5';

const weatherClient = axios.create({
  baseURL: OPENWEATHER_BASE,
  timeout: 10000,
});

const getWeatherData = async (lat, lon) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    // Return mock data when no API key is set
    return getMockWeather(lat, lon);
  }

  try {
    const [current, forecast] = await Promise.all([
      weatherClient.get(`/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`),
      weatherClient.get(`/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&cnt=40`),
    ]);

    const curr = current.data;
    const forecastDays = processForecast(forecast.data.list);

    return {
      temperature: Math.round(curr.main.temp),
      feelsLike: Math.round(curr.main.feels_like),
      humidity: curr.main.humidity,
      condition: curr.weather[0].main,
      description: getFarmingDescription(curr.weather[0].main, curr.main.humidity),
      windSpeed: Math.round(curr.wind.speed * 3.6),
      icon: getWeatherEmoji(curr.weather[0].icon),
      uvIndex: 0,
      precipitation: Math.round((curr.rain?.['1h'] || 0) * 100),
      forecast: forecastDays,
    };
  } catch (error) {
    console.error('Weather API error:', error.message);
    return getMockWeather(lat, lon);
  }
};

const processForecast = (list) => {
  const days = {};
  list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString('en-US', { weekday: 'short' });
    if (!days[day]) {
      days[day] = { day, high: item.main.temp_max, low: item.main.temp_min, icon: getWeatherEmoji(item.weather[0].icon), condition: item.weather[0].main };
    } else {
      days[day].high = Math.max(days[day].high, item.main.temp_max);
      days[day].low = Math.min(days[day].low, item.main.temp_min);
    }
  });

  return Object.values(days).slice(0, 5).map(d => ({
    ...d,
    high: Math.round(d.high),
    low: Math.round(d.low),
  }));
};

const getWeatherEmoji = (icon) => {
  const map = {
    '01d': '☀️', '01n': '🌙', '02d': '⛅', '02n': '⛅',
    '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️', '13d': '🌨️', '13n': '🌨️',
    '50d': '🌫️', '50n': '🌫️',
  };
  return map[icon] || '⛅';
};

const getFarmingDescription = (condition, humidity) => {
  const descriptions = {
    Clear: humidity > 70 ? 'Sunny with high humidity — good for most crops' : 'Clear skies — ideal day for fieldwork',
    Clouds: 'Overcast conditions — suitable for transplanting seedlings',
    Rain: 'Rainfall expected — hold off on spraying and harvesting',
    Drizzle: 'Light rain — check drainage in low-lying fields',
    Thunderstorm: 'Severe weather — avoid fieldwork, secure equipment',
    Snow: 'Cold conditions — protect frost-sensitive crops',
    Mist: 'High moisture — watch for fungal disease outbreaks',
  };
  return descriptions[condition] || 'Monitor conditions throughout the day';
};

const getMockWeather = (lat, lon) => ({
  temperature: 24,
  feelsLike: 26,
  humidity: 68,
  condition: 'Partly Cloudy',
  description: 'Good conditions for fieldwork today',
  windSpeed: 12,
  icon: '⛅',
  uvIndex: 6,
  precipitation: 15,
  forecast: [
    { day: 'Mon', high: 26, low: 18, condition: 'Sunny', icon: '☀️' },
    { day: 'Tue', high: 23, low: 16, condition: 'Cloudy', icon: '☁️' },
    { day: 'Wed', high: 19, low: 14, condition: 'Rainy', icon: '🌧️' },
    { day: 'Thu', high: 22, low: 15, condition: 'Cloudy', icon: '⛅' },
    { day: 'Fri', high: 28, low: 19, condition: 'Sunny', icon: '☀️' },
  ],
});

module.exports = { getWeatherData };
