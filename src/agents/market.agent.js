const { generateAI } = require("../ai/ai.gateway");

async function runMarketAgent(data) {

    console.log("📊 Running Market Agent...");

    const prompt = `
You are Mercury AI Market Agent.

Your job is to analyze the marketplace.

Analyze:

Product:
${data.product_name}

Category:
${data.category || "Unknown"}

Brand:
${data.brand || "Unknown"}

Condition:
${data.condition || "Unknown"}

Price:
${data.price}

City:
${data.city}

Return ONLY valid JSON.

Structure:

{
    "demand_level":"",
    "competition_level":"",
    "best_city":"",
    "estimated_sale_days":0,
    "best_publish_day":"",
    "best_publish_time":"",
    "reasoning":""
}

Rules:

- Analyze local demand.
- Analyze competition.
- Suggest best publish time.
- Return ONLY JSON.
`;

    try {

        const text = await generateAI(prompt);

        const result = JSON.parse(text);

        console.log("📈 Market Result:");
        console.dir(result, { depth: null });

        return result;

    } catch (error) {

        console.error("Market Agent Error:", error);

        return {
            demand_level: "Unknown",
            competition_level: "Unknown",
            best_city: data.city,
            estimated_sale_days: 0,
            best_publish_day: "",
            best_publish_time: "",
            reasoning: "Market Agent failed"
        };
    }
}

module.exports = {
    runMarketAgent,
};