const {
  analyzeProduct,
} = require("../ai/gemini.service");

const {
  pricingAgent,
} = require("../agents");


const {
  saveAnalysis,
} = require("./history.service");


async function analyze(data) {

  console.log("🤖 Running Pricing Agent...");

  const pricing = await pricingAgent(data);

  console.log("💰 Pricing Result:", pricing);


  const raw = await analyzeProduct(data);

  console.log("🔥 RAW GEMINI:", raw);


  let result;

  try {
    result = JSON.parse(raw);

  } catch (err) {

    console.error("❌ JSON PARSE ERROR:", err);

    throw new Error("Gemini returned invalid JSON");
  }


  result.pricing_agent = pricing;


  const id = await saveAnalysis(
    data,
    result
  );


  return {
    id,
    ...result,
  };
}


module.exports = {
  analyze,
};