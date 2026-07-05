const { analyze } = require("../services/analyze.service");

async function analyzeController(req, res) {
    try {
        const result = await analyze(req.body);

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}

module.exports = {
    analyzeController
};