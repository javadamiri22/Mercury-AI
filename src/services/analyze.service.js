const { analyzeProduct } = require("../ai/gemini.service");

async function analyze(data) {
    const result = await analyzeProduct(data);

    return JSON.parse(result);
}

module.exports = {
    analyze
};