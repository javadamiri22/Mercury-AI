const { runAgents } = require("../orchestrator/agent.orchestrator");
const { analyzeProduct } = require("../ai/gemini.service");
const { saveAnalysis } = require("../database/history.repository");

async function analyze(data) {

    console.log("📥 Analyze request received");

    // =========================
    // Run All Specialized Agents
    // =========================
    const agents = await runAgents(data);

    // =========================
    // Run Main Orchestrator AI
    // =========================
    const orchestrator = await analyzeProduct(data);

    console.log("========== ORCHESTRATOR ==========");
    console.dir(orchestrator, { depth: null });
    console.log("==================================");

    // =========================
    // Standard Response Structure
    // =========================
    const finalResult = {
        summary: orchestrator.summary,
        reasoning: orchestrator.reasoning,

        agents: {
            pricing: agents.pricing_agent,
            market: agents.market_agent,
            listing: agents.listing_agent,
        },

        metadata: {
            version: "0.1.0",
            engine: "Mercury AI",
            analyzed_at: new Date().toISOString(),
        },
    };

    console.log("========== FINAL RESULT ==========");
    console.dir(finalResult, { depth: null });
    console.log("==================================");

    const id = await saveAnalysis(data, {
        summary: finalResult.summary,
        reasoning: finalResult.reasoning,

        pricing: {
            recommended_price:
                finalResult.agents.pricing.recommended_price,
        },

        market: {
            demand:
                finalResult.agents.market.demand_level,

            best_city:
                finalResult.agents.market.best_city,
        },
    });

    return {
        id,
        ...finalResult,
    };
}

module.exports = {
    analyze,
};