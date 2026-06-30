const { createBanner } = require("./create");
const { listBanner } = require("./list");
const { deleteBanner } = require("./delete");
const { updateBanner } = require("./update");
const { getBanner } = require("./get");

module.exports = {
  createBanner,
  deleteBanner,
  updateBanner,
  listBanner,
  getBanner,
};
