const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeProduct(data) {
  const prompt = `
You are a professional marketplace analyst.

Analyze the following marketplace listing.

Product:
${data.product_name}

Price:
${data.price}

City:
${data.city}

IMPORTANT:
Return ONLY valid JSON.
Do NOT use markdown.
Do NOT wrap the response inside \`\`\`.

Example:

{
  "opportunity_score": 85,
  "recommended_price": 29500000,
  "demand": "High",
  "best_city": "Tehran",
  "publish": true,
  "reasoning": "Demand is high and price is competitive."
}
`;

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

    if (error.message) {
      console.error(error.message);
    }

    if (error.status) {
      console.error("Status:", error.status);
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