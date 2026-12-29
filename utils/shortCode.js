const crypto = require("crypto");

function generateShortCode(length = 7) {
  return crypto.randomBytes(length).toString("base64url").slice(0, length);
}

function isValidUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

module.exports = {
  generateShortCode,
  isValidUrl,
};
