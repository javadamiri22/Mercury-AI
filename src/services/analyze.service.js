const { analyzeProduct } = require("../ai/gemini.service");
const { saveAnalysis } = require("../database/analysis.repository");

async function analyze(data) {
  const raw = await analyzeProduct(data);

  console.log("RAW GEMINI:", raw);

  let result;

  try {
    result = JSON.parse(raw);
  } catch (err) {
    console.error("JSON PARSE ERROR:", err);
    throw new Error("Gemini returned invalid JSON");
  }

  const id = await saveAnalysis(data, result);

  return {
    id,
    ...result,
  };
}

module.exports = {
  analyze,
};