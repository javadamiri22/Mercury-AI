const { publish } = require("../marketplaces/marketplace.manager");

async function publishListing(agents) {

    console.log("================================");
    console.log("📦 Publishing Service");
    console.log("================================");

    const publishObject = agents.publishing_agent;

    const platform = publishObject.platform;

    const result = await publish(
        platform,
        publishObject
    );

    console.log("================================");
    console.log("📦 Publish Result");
    console.dir(result, { depth: null });
    console.log("================================");

    return result;

}

module.exports = {
    publishListing,
};