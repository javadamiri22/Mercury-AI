const { runAgents } = require("../orchestrator/agent.orchestrator");
const { analyzeProduct } = require("../ai/gemini.service");
const { saveAnalysis } = require("../database/history.repository");
const { publishListing } = require("./publishing.service");

async function analyze(data) {

    console.log("📥 Analyze request received");

    // =========================
    // Run All Agents
    // =========================
    const agents = await runAgents(data);

    // =========================
    // Run Main AI
    // =========================
    const orchestrator = await analyzeProduct(data);

    // =========================
    // Publish Pipeline
    // =========================
    const publishResult = await publishListing(agents);

    // =========================
    // Final Result
    // =========================
    const finalResult = {

        summary: orchestrator.summary,

        reasoning: orchestrator.reasoning,

        agents,

        publish: publishResult,

        metadata: {
            engine: "Mercury AI",
            version: "0.3.0",
            analyzed_at: new Date().toISOString()
        }

    };

    const id = await saveAnalysis(data, {

        summary: finalResult.summary,

        reasoning: finalResult.reasoning,

        pricing: {
            recommended_price:
                agents.pricing_agent.recommended_price
        },

        market: {
            demand:
                agents.market_agent.demand_level,

            best_city:
                agents.market_agent.best_city
        }

    });

    return {

        id,

        ...finalResult

    };

}

module.exports = {
    analyze,
};