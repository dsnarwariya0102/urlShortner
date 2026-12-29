const Url = require("../models/Url");
const { generateShortCode, isValidUrl } = require("../utils/shortCode");

async function createUniqueShortCode() {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const shortCode = generateShortCode();
    const existing = await Url.findOne({ shortCode });
    if (!existing) {
      return shortCode;
    }
  }

  throw new Error("Unable to generate a unique short code");
}

async function createShortUrl(req, res) {
  try {
    const originalUrl = req.body.url || req.body.originalUrl;

    if (!originalUrl) {
      return res.status(400).json({ message: "url is required" });
    }

    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ message: "Please provide a valid http or https URL" });
    }

    const shortCode = await createUniqueShortCode();
    const url = await Url.create({
      originalUrl,
      shortCode,
      createdBy: req.user._id,
    });

    const shortUrl = `${req.protocol}://${req.get("host")}/${shortCode}`;

    return res.status(201).json({
      message: "Short URL created",
      data: {
        id: url._id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl,
        clicks: url.clicks,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create short URL", error: error.message });
  }
}

async function redirectToOriginal(req, res) {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      return res.status(404).json({ message: "Short URL not found" });
    }

    return res.redirect(url.originalUrl);
  } catch (error) {
    return res.status(500).json({ message: "Failed to redirect", error: error.message });
  }
}

module.exports = {
  createShortUrl,
  redirectToOriginal,
};
