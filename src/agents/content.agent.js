const { generateContent } = require("../ai/ai.gateway");

async function contentAgent(data) {

    console.log("✍️ Running Content Agent...");

    const prompt = `
You are Mercury AI Content Agent.

You are an expert copywriter for online marketplaces.

Generate a complete listing ready for publication.

Product Name:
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

Description:
${data.description || "None"}

Return ONLY valid JSON.

{
    "title":"",
    "short_description":"",
    "full_description":"",
    "bullet_points":[],
    "seo_keywords":[],
    "hashtags":[],
    "call_to_action":"",
    "platforms":{
        "divar":"",
        "sheypoor":"",
        "instagram":"",
        "telegram":""
    }
}

Rules:

- Professional sales copy.
- High conversion.
- SEO optimized.
- Trustworthy.
- Attractive title.
- Write naturally.
- No markdown.
- Return JSON only.
`;

    try {

        const text = await generateContent(prompt);

        const result = JSON.parse(text);

        console.log("✍️ Content Result:");
        console.dir(result, { depth: null });

        return result;

    } catch (err) {

        console.error(err);

        return {

            title: data.product_name,

            short_description: data.description || "",

            full_description: data.description || "",

            bullet_points: [],

            seo_keywords: [],

            hashtags: [],

            call_to_action: "",

            platforms: {
                divar: "",
                sheypoor: "",
                instagram: "",
                telegram: ""
            }

        };

    }

}

module.exports = {
    contentAgent,
};