const {
    saveAnalysis,
    getHistory,
} = require("../database/history.repository");

async function history() {
    return await getHistory();
}

module.exports = {
    history,
    saveAnalysis,
};