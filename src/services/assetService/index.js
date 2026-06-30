const { createAssetService } = require("./create");
const { listAssetService } = require("./list");
const { deleteAssetService } = require("./delete");
const { updateAssetService } = require("./update");
const { getAssetService } = require("./get");

module.exports = {
  createAssetService,
  deleteAssetService,
  updateAssetService,
  listAssetService,
  getAssetService,
};
