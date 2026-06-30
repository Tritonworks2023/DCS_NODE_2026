const { createAd } = require("./create");
const { listAds } = require("./list");
const { deleteAd } = require("./delete");
const { updateAd } = require("./update");
const { getAd } = require("./getad");
const { updateLike } = require("./likes");

module.exports = {
  createAd,
  listAds,
  deleteAd,
  updateAd,
  getAd,
  updateLike,
};
