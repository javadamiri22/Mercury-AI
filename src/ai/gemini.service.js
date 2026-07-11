const { GoogleGenAI } = require("@google/genai");

const {
  buildMarketplacePrompt,
} = require("./prompt/marketplace.prompt");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ===== DEBUG =====
console.log("================================");
console.log("Gemini Service Loaded");
console.log("API KEY EXISTS:", !!process.env.GEMINI_API_KEY);

if (process.env.GEMINI_API_KEY) {
  console.log(
    "API KEY PREFIX:",
    process.env.GEMINI_API_KEY.substring(0, 8) + "..."
  );
}

console.log("================================");
// =================

async function analyzeProduct(data) {
  const prompt = buildMarketplacePrompt(data);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text;

    // Remove markdown if Gemini still returns it
    text = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    console.log("========== GEMINI RESPONSE ==========");
    console.log(text);
    console.log("=====================================");

    return text;
  } catch (error) {
    console.error("========== GEMINI ERROR ==========");

    console.error("Status:", error.status);

    if (error.message) {
      console.error(error.message);
    }

    if (error.response) {
      console.error(error.response);
    }

    throw error;
  }
}

module.exports = {
  analyzeProduct,
};