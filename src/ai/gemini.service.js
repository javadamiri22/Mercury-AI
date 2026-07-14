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

// -----------------------------
// Generic Gemini Function
// -----------------------------
async function generateContent(prompt) {

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });

    let text = response.text;

    text = text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    return text;
}

// -----------------------------
// Marketplace Analysis
// -----------------------------
async function analyzeProduct(data) {

    const prompt = buildMarketplacePrompt(data);

    try {

        const text = await generateContent(prompt);

        console.log("========== GEMINI RESPONSE ==========");
        console.log(text);
        console.log("=====================================");

        return JSON.parse(text);

    } catch (error) {

        console.error("========== GEMINI ERROR ==========");
        console.error(error);

        throw error;
    }
}

module.exports = {
    analyzeProduct,
    generateContent,
};