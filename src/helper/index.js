const { generateSlots } = require("./generateSlots");
const { sendMessage } = require("./notification");
const { readEmail } = require("./emailReader");
const billplz = require("./billplz");
const nuveqService = require("./doorAccess");
const { generateUploadUrl, generateSignedGetUrl } = require("./s3");
const service_account = require("./serviceAccount");

module.exports = {
  generateSignedGetUrl,
  generateUploadUrl,
  generateSlots,
  sendMessage,
  readEmail,
  billplz,
  nuveqService,
  service_account,
};
