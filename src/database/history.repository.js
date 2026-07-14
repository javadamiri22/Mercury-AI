const { v4: uuidv4 } = require("uuid");
const db = require("./db");

async function saveAnalysis(input, result) {

    console.log("===== SAVE ANALYSIS =====");
    console.dir(result, { depth: null });
    console.log("=========================");

    const id = uuidv4();

    const query = `
        INSERT INTO analyses (
            id,
            product_name,
            price,
            city,
            opportunity_score,
            recommended_price,
            demand,
            best_city,
            publish,
            reasoning
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    `;

    const values = [
        id,
        input.product_name,
        input.price,
        input.city,

        // تصمیم نهایی Orchestrator
        result.summary.opportunity_score,

        // Pricing Agent
        result.pricing_agent.recommended_price,

        // Market Agent
        result.market_agent.demand_level,

        result.market_agent.best_city,

        // تصمیم نهایی
        result.summary.publish,

        result.reasoning,
    ];

    await db.query(query, values);

    return id;
}

async function getHistory() {

    const result = await db.query(`
        SELECT
            id,
            product_name,
            price,
            city,
            opportunity_score,
            recommended_price,
            demand,
            best_city,
            publish,
            reasoning,
            created_at
        FROM analyses
        ORDER BY created_at DESC
    `);

    return result.rows;
}

module.exports = {
    saveAnalysis,
    getHistory,
};