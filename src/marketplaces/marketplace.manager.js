async function publish(platform, publishObject) {

    console.log("================================");
    console.log("📤 Marketplace Manager");
    console.log("Platform:", platform);
    console.log("================================");

    switch (platform.toLowerCase()) {

        case "divar": {

            const {
                publishToDivar,
            } = require("./providers/divar.connector");

            return await publishToDivar(
                publishObject
            );

        }

        case "sheypoor": {

            throw new Error(
                "Sheypoor Connector Not Implemented"
            );

        }

        case "amazon": {

            throw new Error(
                "Amazon Connector Not Implemented"
            );

        }

        default:

            throw new Error(
                `Unsupported marketplace: ${platform}`
            );

    }

}

module.exports = {
    publish,
};