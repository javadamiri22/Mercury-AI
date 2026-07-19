async function publishToDivar(publishObject) {

    console.log("================================");
    console.log("🏠 Divar Connector");
    console.log("================================");

    console.log("📤 Listing Ready For Divar");

    console.dir(publishObject, {
        depth: null
    });

    return {

        success: true,

        platform: "Divar",

        status: "READY",

        listing_id: null,

        published: false,

        message:
            "Divar Connector is ready. Auto publishing is not implemented yet.",

        payload: publishObject

    };

}

module.exports = {
    publishToDivar,
};