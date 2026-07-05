const { analyzeProduct } = require("../ai/gemini.service");
const { saveAnalysis } = require("../database/analysis.repository");

async function analyze(data) {
    const result = JSON.parse(await analyzeProduct(data));

    const id = await saveAnalysis(data, result);

    return {
        id,
        ...result
    };
}

module.exports = {
    analyze
};