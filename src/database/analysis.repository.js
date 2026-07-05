const { v4: uuidv4 } = require("uuid");
const db = require("./db");

async function saveAnalysis(input, result) {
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
        result.opportunity_score,
        result.recommended_price,
        result.demand,
        result.best_city,
        result.publish,
        result.reasoning,
    ];

    await db.query(query, values);

    return id;
}

module.exports = {
    saveAnalysis,
};