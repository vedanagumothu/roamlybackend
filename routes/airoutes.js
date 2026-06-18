const express = require("express");
const router = express.Router();

const protect = require("../middleware/authmiddleware");
const checkGeminiLimit = require("../middleware/checkGeminiLimit");
const {generateAITrip,replanTrip} = require("../controllers/aicontroller");

router.get(
    "/generate/:id",
    protect,
    checkGeminiLimit,
    generateAITrip
);

router.post(
    "/replan/:id",
    protect,
    replanTrip
);

module.exports = router;