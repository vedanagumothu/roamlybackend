const axios = require("axios");

const getWeatherForecast = async (city) => {
  try {
    const apiKey = process.env.WEATHER_API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
    );

    const forecast = response.data.list;

    const weatherData = [];

    for (let i = 0; i < forecast.length; i += 8) {
      weatherData.push({
        day: `Day ${weatherData.length + 1}`,
        weather: forecast[i].weather[0].main,
        temp: forecast[i].main.temp,
      });
    }

    return weatherData.slice(0, 5);
  } catch (error) {
    console.error("Weather Service Error:", error.message);
    return [];
  }
};

module.exports = getWeatherForecast;