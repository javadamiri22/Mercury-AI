const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
    res.json({
        success: true,
        service: "Mercury AI",
        status: "running"
    });
});

module.exports = router;