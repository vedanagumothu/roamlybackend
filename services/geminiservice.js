const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

const generateTripPlan = async(data)=>{

const prompt = `
Generate a ${data.days} day trip itinerary.

Destination: ${data.destination}
Budget: ₹${data.budget}
Travellers: ${data.people}
Weather Forecast:

${data.weatherForecast
  ?.map(
    day =>
      `${day.day}: ${day.weather}, ${day.temp}°C`
  )
  .join("\n") || ""}

Avoid outdoor activities on rainy days.
Prefer indoor attractions during rain.

Also compare transport options from
${data.origin} to ${data.destination}.

Include:

Flight
Train
Bus
Car

Estimate cost, travel time, comfort score.

Return:

"transportComparison":[
 {
   "mode":"",
   "cost":0,
   "time":"",
   "comfort":0,
   "recommended":false
 }
]

IMPORTANT:
Return ONLY valid JSON.
Do NOT use markdown.
Do NOT wrap response in \`\`\`json.
Do NOT add explanations.

Format:

Format:

{
  "itinerary": {
    "day1": [],
    "day2": [],
    "day3": [],
    "day4": [],
    "day5": []
  },

  "hotels": [],

  "restaurants": [],

  "attractions": [],

  "hiddenGems": [],

  "packingList": [],

  "travelTips": [],
  "transportComparison":[]
}
`;

const result = await model.generateContent(prompt);

console.log(result.response.text());
return result.response.text();
};
module.exports = generateTripPlan;