const { runAgents } = require("../orchestrator/agent.orchestrator");
const { analyzeProduct } = require("../ai/gemini.service");
const { saveAnalysis } = require("../database/history.repository");

async function analyze(data) {

    console.log("📥 Analyze request received");

    // =========================
    // Run All Agents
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
    // Final Result
    // =========================
    const finalResult = {

        summary: orchestrator.summary,

        reasoning: orchestrator.reasoning,

        agents,

        publish_ready: agents.publishing_agent,

        metadata: {
            engine: "Mercury AI",
            version: "0.2.0",
            analyzed_at: new Date().toISOString()
        }

    };

    console.log("========== FINAL RESULT ==========");
    console.dir(finalResult, { depth: null });
    console.log("==================================");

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