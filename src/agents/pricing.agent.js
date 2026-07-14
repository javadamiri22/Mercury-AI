const { generateAI } = require("../ai/ai.gateway");

async function pricingAgent(data) {

    console.log("🤖 Running Pricing Agent...");

    const prompt = `
You are Mercury AI Pricing Agent.

Your job is to analyze marketplace product pricing.

Analyze:

Product:
${data.product_name}

Category:
${data.category || "Unknown"}

Brand:
${data.brand || "Unknown"}

Condition:
${data.condition || "Unknown"}

Current Price:
${data.price}

City:
${data.city}

Return ONLY valid JSON.

Structure:

{
    "recommended_price":0,
    "min_price":0,
    "max_price":0,
    "status":"",
    "reasoning":""
}

Rules:

- Consider local market.
- Consider condition.
- Consider demand.
- Return ONLY JSON.
`;

    try {

        const text = await generateAI(prompt);

        const result = JSON.parse(text);

        console.log("💰 Pricing Result:");
        console.dir(result, { depth: null });

        return result;

    } catch (error) {

        console.error("Pricing Agent Error:", error);

        return {
            recommended_price: data.price || 0,
            min_price: 0,
            max_price: 0,
            status: "Unknown",
            reasoning: "Pricing Agent failed"
        };
    }
}

module.exports = {
    pricingAgent,
};