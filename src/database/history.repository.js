const db = require("./db");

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
    getHistory,
};