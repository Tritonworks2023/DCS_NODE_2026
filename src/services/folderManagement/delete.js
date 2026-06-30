const model = require("../../model/index");

const deleteFolder = async (id) => {
  const data = await model.folderManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteFolder };
