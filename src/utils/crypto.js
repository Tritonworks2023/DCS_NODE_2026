// /utils/encryption.js
const crypto = require("crypto");

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12; // recommended length for GCM
console.log(require("crypto").randomBytes(32).toString("base64"));
// ⚠️ Key must be 32 bytes after decoding
// Recommended: store a BASE64-encoded key in your .env
// Example: ENCRYPTION_KEY=k0rUxDG1g8zqkMZ/4KCOgv85SChKX/6ZqO4ZShMPkpQ=
const SECRET_KEY = Buffer.from(
  "EWPfwHUTAqEPvyXYdSE99UDmsK4S7kD4Rc74nuuKOVo=",
  "base64"
);

// Encrypt data
function encryptData(plaintext) {
  if (!plaintext) return null;

  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);

  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  // Combine IV, Tag, and Ciphertext into a base64 JSON payload
  const payload = {
    iv: iv.toString("base64"),
    tag: tag.toString("base64"),
    data: encrypted.toString("base64"),
  };

  return Buffer.from(JSON.stringify(payload)).toString("base64");
}

// Decrypt data
function decryptData(encryptedBase64) {
  if (!encryptedBase64) return null;

  const jsonStr = Buffer.from(encryptedBase64, "base64").toString("utf8");
  const { iv, tag, data } = JSON.parse(jsonStr);

  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    SECRET_KEY,
    Buffer.from(iv, "base64")
  );

  decipher.setAuthTag(Buffer.from(tag, "base64"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(data, "base64")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}

module.exports = { encryptData, decryptData };
