const { createAssetCategory } = require("./create");
const { listAssetCategory } = require("./list");
const { deleteAssetCategory } = require("./delete");
const { updateAssetCategory } = require("./update");
const { getAssetCategory } = require("./get");

module.exports = {
  createAssetCategory,
  deleteAssetCategory,
  updateAssetCategory,
  listAssetCategory,
  getAssetCategory,
};
