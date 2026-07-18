const { ZodError } = require("zod");

const { analyzeSchema } = require("../validators/analyze.validator");
const { analyze } = require("../services/analyze.service");
const response = require("../utils/response");

async function analyzeController(req, res) {

    try {

        console.log("================================");
        console.log("📥 Analyze Request Received");
        console.log("================================");

        const validatedData = analyzeSchema.parse(req.body);

        const result = await analyze(validatedData);

        return response.success(
            res,
            result,
            "Analysis completed successfully"
        );

    } catch (error) {

        console.error("================================");
        console.error("❌ Analyze Controller Error");
        console.error(error);
        console.error("================================");

        if (error instanceof ZodError) {

            return response.error(
                res,
                error.issues[0].message,
                400
            );

        }

        return response.error(
            res,
            error.message || "Internal Server Error",
            500
        );

    }

}

module.exports = {
    analyzeController,
};