const express = require("express");
const { chatWithGemini } = require("../controllers/chat.controller");

const router = express.Router();

router.post("/", chatWithGemini);

module.exports = router;
