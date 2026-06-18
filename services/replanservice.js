const { GoogleGenerativeAI }
= require("@google/generative-ai");

const genAI =
  new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
  );

const model =
  genAI.getGenerativeModel({
    model: "gemini-2.5-flash"
  });

const generateReplannedTrip =
async (data) => {

const prompt = `
Destination:
${data.destination}

Reason:
${data.reason}

Current Itinerary:
${JSON.stringify(data.itinerary)}

Weather Forecast:
${JSON.stringify(data.weatherForecast)}

Update ONLY the affected day.

Keep budget similar.

IMPORTANT:
Return ONLY valid JSON.
Do NOT use markdown.
Do NOT wrap response in \`\`\`json.
Do NOT add explanations.

{
  "updatedDay":"",
  "activities":[]
}
  
`;

const result =
 await model.generateContent(prompt);

return result.response.text();
};

module.exports =
 generateReplannedTrip;