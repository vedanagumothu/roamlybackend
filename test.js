const { GoogleGenerativeAI } =
require("@google/generative-ai");

const genAI =
new GoogleGenerativeAI("YOUR_NEW_KEY");

async function run() {
  const model =
  genAI.getGenerativeModel({
    model: "gemini-2.0-flash"
  });

  const result =
  await model.generateContent(
    "Say hello"
  );

  console.log(
    result.response.text()
  );
}

run();