require("dotenv").config();

const getWeatherForecast = require("./services/weatherservice");

async function test() {
  const data = await getWeatherForecast("Goa");

  console.log(data);
}
console.log("KEY:", process.env.WEATHER_API_KEY);
test();