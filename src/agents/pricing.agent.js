const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});


async function pricingAgent(data) {

    const prompt = `
You are Mercury AI Pricing Agent.

Analyze product price.

Product:
${data.product_name}

Category:
${data.category || "Unknown"}

Current Price:
${data.price}

City:
${data.city}

Return ONLY JSON.

Structure:

{
 "recommended_price":0,
 "min_price":0,
 "max_price":0,
 "status":"",
 "reasoning":""
}

No markdown.
`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });


    let text = response.text;

    text = text
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();


    return JSON.parse(text);
}


module.exports = {
    pricingAgent,
};