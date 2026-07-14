const { generateAI } = require("../ai/ai.gateway");

async function listingAgent(data) {

    console.log("📝 Running Listing Agent...");

    const prompt = `
You are Mercury AI Listing Agent.

Your ONLY job is to evaluate listing quality.

Product:
${data.product_name}

Category:
${data.category || "Unknown"}

Brand:
${data.brand || "Unknown"}

Condition:
${data.condition || "Unknown"}

Description:
${data.description || "None"}

Price:
${data.price}

Return ONLY valid JSON.

Structure:

{
    "score":0,
    "strengths":[],
    "weaknesses":[],
    "recommendations":[]
}

Rules:

- Evaluate listing quality only.
- Do not analyze pricing.
- Do not analyze market demand.
- Return ONLY JSON.
`;

    try {

        const text = await generateAI(prompt);

        const result = JSON.parse(text);

        console.log("📝 Listing Result:");
        console.dir(result, { depth: null });

        return result;

    } catch (error) {

        console.error("Listing Agent Error:", error);

        return {
            score: 0,
            strengths: [],
            weaknesses: [],
            recommendations: [
                "Unable to analyze listing."
            ]
        };
    }
}

module.exports = {
    listingAgent,
};