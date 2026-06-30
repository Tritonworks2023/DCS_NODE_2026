const { createAsset } = require("./create");
const { listAsset } = require("./list");
const { deleteAsset } = require("./delete");
const { updateAsset } = require("./update");
const { getAsset } = require("./get");

module.exports = {
  createAsset,
  deleteAsset,
  updateAsset,
  listAsset,
  getAsset,
};
