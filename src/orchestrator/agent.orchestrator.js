const { pricingAgent } = require("../agents/pricing.agent");
const { runMarketAgent } = require("../agents/market.agent");
const { listingAgent } = require("../agents/listing.agent");

async function runAgents(data) {

    console.log("================================");
    console.log("🚀 Agent Orchestrator Started");
    console.log("================================");

    // =========================
    // Pricing Agent
    // =========================
    console.log("🤖 Running Pricing Agent...");

    const pricingResult = await pricingAgent(data);

    console.log("💰 Pricing Result");
    console.dir(pricingResult, { depth: null });


    // =========================
    // Market Agent
    // =========================
    console.log("📊 Running Market Agent...");

    const marketResult = await runMarketAgent(data);

    console.log("📈 Market Result");
    console.dir(marketResult, { depth: null });


    // =========================
    // Listing Agent
    // =========================
    console.log("📝 Running Listing Agent...");

    const listingResult = await listingAgent(data);

    console.log("📄 Listing Result");
    console.dir(listingResult, { depth: null });


    console.log("================================");
    console.log("✅ Agent Orchestrator Finished");
    console.log("================================");


    return {
        pricing_agent: pricingResult,
        market_agent: marketResult,
        listing_agent: listingResult,
    };
}

module.exports = {
    runAgents,
};