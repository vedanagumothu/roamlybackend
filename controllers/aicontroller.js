const Trip = require("../models/trip");
const generateTripPlan = require("../services/geminiservice");
const {optimizeTrip,generateBudgetBreakdown} = require("../services/budgetservice");
const User = require("../models/user");
const getWeatherForecast = require("../services/weatherservice");
const generateReplannedTrip =require("../services/replanservice");
const generateAITrip = async (req, res) => {
  try {

    console.log("Generating trip for:", req.params.id);

    const trip = await Trip.findById(req.params.id);
    const weatherForecast =await getWeatherForecast(trip.destination);

    console.log("Trip found:", trip.destination);

    const budgetBreakdown = generateBudgetBreakdown(trip.budget);

    const aiResponse = await generateTripPlan({
      destination: trip.destination,
      budget: trip.budget,
      people: trip.people,
      days: 5,
      weatherForecast
    });

    const cleanResponse = aiResponse
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    console.log("RAW GEMINI RESPONSE:");
    let aiData;

try {
  aiData = JSON.parse(cleanResponse);
} catch (err) {
  console.error("JSON PARSE ERROR");
  console.error(cleanResponse);

  return res.status(500).json({
    message: "Gemini returned invalid JSON"
  });
}

    trip.itinerary = aiData.itinerary;
    trip.packingList = aiData.packingList || [];
    trip.travelTips = aiData.travelTips || [];
    trip.budgetBreakdown = budgetBreakdown;
    trip.weatherForecast = weatherForecast;
    trip.transportComparison = aiData.transportComparison || [];
    await trip.save();

    console.log("Trip saved successfully");

    res.status(200).json(aiData);

  } catch (error) {

    console.error("FULL ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
};
const replanTrip = async (req, res) => {
  try {

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    // NEW WEATHER
    const latestWeather =
      await getWeatherForecast(
        trip.destination
      );

    // ADD THIS HERE 👇
    let changedDay = null;

    for (
      let i = 0;
      i < latestWeather.length;
      i++
    ) {
      if (
        latestWeather[i].weather !==
        trip.weatherForecast[i]?.weather
      ) {
        changedDay = i + 1;
        break;
      }
    }

    // ADD THIS TOO 👇
    if (!changedDay) {
      return res.status(200).json({
        message:
          "No weather changes detected"
      });
    }

    const reason = `
      Weather changed on Day ${changedDay}

      Old:
      ${trip.weatherForecast[changedDay - 1].weather}

      New:
      ${latestWeather[changedDay - 1].weather}
    `;

    const aiResponse =
      await generateReplannedTrip({
        destination: trip.destination,
        itinerary: trip.itinerary,
        weatherForecast: latestWeather,
        reason
      });

    const cleanResponse = aiResponse

  .replace(/```json/g, "")

  .replace(/```/g, "")

  .trim();



console.log("REPLAN RESPONSE:");

console.log(cleanResponse);



const updatedPlan = JSON.parse(cleanResponse);



    trip.replannedVersions.push({
      reason,
      updatedPlan,
      createdAt: new Date()
    });

trip.weatherForecast = latestWeather;
    await trip.save();

    res.status(200).json(updatedPlan);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {generateAITrip,replanTrip};