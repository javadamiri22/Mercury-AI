function success(
    res,
    data = null,
    message = "Success",
    status = 200
) {

    return res.status(status).json({

        success: true,

        message,

        timestamp: new Date().toISOString(),

        metadata: {
            engine: "Mercury AI",
            version: "0.1.0"
        },

        data

    });

}

function error(
    res,
    message = "Internal Server Error",
    status = 500,
    details = null
) {

    return res.status(status).json({

        success: false,

        message,

        timestamp: new Date().toISOString(),

        metadata: {
            engine: "Mercury AI",
            version: "0.1.0"
        },

        details

    });

}

module.exports = {
    success,
    error,
};