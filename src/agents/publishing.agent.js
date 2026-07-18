async function publishingAgent(data, agents) {

    console.log("📤 Running Publishing Agent...");

    const publishObject = {

        status: "READY_TO_PUBLISH",

        platform: "Divar",

        product: {
            name: data.product_name,
            category: data.category,
            brand: data.brand,
            condition: data.condition
        },

        listing: {
            title: agents.content_agent.title,
            description: agents.content_agent.full_description,
            price: agents.pricing_agent.recommended_price,
            city: agents.market_agent.best_city
        },

        seo: {
            keywords: agents.content_agent.seo_keywords,
            hashtags: agents.content_agent.hashtags
        },

        recommendation: {
            publish_day: agents.market_agent.best_publish_day,
            publish_time: agents.market_agent.best_publish_time
        }

    };

    console.log("📤 Publishing Result");
    console.dir(publishObject, { depth: null });

    return publishObject;

}

module.exports = {
    publishingAgent,
};