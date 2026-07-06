const { history } = require("../services/history.service");

async function historyController(req, res) {
    try {
        const data = await history();

        res.json({
            success: true,
            data,
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

module.exports = {
    historyController,
};