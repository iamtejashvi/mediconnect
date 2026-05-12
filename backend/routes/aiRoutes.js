const express = require("express");

const router = express.Router();

const {
    checkSymptoms
} = require("../controllers/aiController");

router.post("/check", checkSymptoms);

module.exports = router;