const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateAI(prompt) {

    let attempts = 3;

    while (attempts > 0) {

        try {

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

        } catch (error) {

            console.log("================================");
            console.log("AI Gateway Error");
            console.log("Attempts Left:", attempts - 1);

            if (error.status) {
                console.log("Status:", error.status);
            }

            console.log("================================");

            // Retry on rate limit

            if (error.status === 429 && attempts > 1) {

                console.log("Waiting 60 seconds...");

                await new Promise(resolve =>
                    setTimeout(resolve, 60000)
                );

                attempts--;

                continue;
            }

            throw error;
        }
    }
}

module.exports = {
    generateAI,
};