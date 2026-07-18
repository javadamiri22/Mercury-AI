const { buildMarketplacePrompt } = require("./prompt/marketplace.prompt");
const { generateAI } = require("./ai.gateway");

// =============================
// Marketplace Orchestrator
// =============================
async function analyzeProduct(data) {

    const prompt = buildMarketplacePrompt(data);

    try {

        const text = await generateAI(prompt);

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
};