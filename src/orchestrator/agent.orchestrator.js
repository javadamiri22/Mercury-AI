const { pricingAgent } = require("../agents/pricing.agent");
const { runMarketAgent } = require("../agents/market.agent");
const { listingAgent } = require("../agents/listing.agent");
const { contentAgent } = require("../agents/content.agent");
const { publishingAgent } = require("../agents/publishing.agent");

async function runAgents(data) {

    console.log("================================");
    console.log("🚀 Mercury AI Agent Orchestrator");
    console.log("================================");

    const agents = {};

    // =========================
    // Pricing Agent
    // =========================
    console.log("🤖 Pricing Agent...");
    agents.pricing_agent = await pricingAgent(data);

    // =========================
    // Market Agent
    // =========================
    console.log("📊 Market Agent...");
    agents.market_agent = await runMarketAgent(data);

    // =========================
    // Listing Agent
    // =========================
    console.log("📝 Listing Agent...");
    agents.listing_agent = await listingAgent(data);

    // =========================
    // Content Agent
    // =========================
    console.log("✍️ Content Agent...");
    agents.content_agent = await contentAgent(data);

    // =========================
    // Publishing Agent
    // =========================
    console.log("📤 Publishing Agent...");
    agents.publishing_agent = await publishingAgent(
        data,
        agents
    );

    console.log("================================");
    console.log("✅ All Agents Finished");
    console.log("================================");

    return agents;
}

module.exports = {
    runAgents,
};