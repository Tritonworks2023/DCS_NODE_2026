const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const getFolder = async (query) => {
  const data = await model.folderManagementModel.findOne({
    folder_type: query.folderType,
    created_by: new ObjectId(query.id),
    is_active: true,
  });
  return data;
};
module.exports = { getFolder };
