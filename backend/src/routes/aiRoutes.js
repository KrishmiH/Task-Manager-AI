const express = require("express");
const { suggestTaskDetails } = require("../controllers/aiController");

const router = express.Router();

router.post("/suggest", suggestTaskDetails);

module.exports = router;