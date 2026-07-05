const express = require("express");

const router = express.Router();

router.use("/health", require("./health"));
router.use("/analyze", require("./analyze"));

module.exports = router;