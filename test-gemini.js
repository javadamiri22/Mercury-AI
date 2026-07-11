require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

async function main() {
  console.log("================================");
  console.log("Testing Gemini...");
  console.log("API Exists:", !!process.env.GEMINI_API_KEY);
  console.log("================================");

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Say only: Mercury AI is working.",
    });

    console.log("SUCCESS");
    console.log(response.text);

  } catch (err) {
    console.log("FAILED");
    console.log("Status:", err.status);

    console.log(err.message);
  }
}

main();
