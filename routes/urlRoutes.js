const express = require("express");
const {
  createShortUrl,
  redirectToOriginal,
} = require("../controllers/urlController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/api/url", authMiddleware, createShortUrl);
router.get("/:shortCode", redirectToOriginal);

module.exports = router;
