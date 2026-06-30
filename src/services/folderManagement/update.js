const model = require("../../model/index");

const updateFolder = async (id, payload) => {
  const data = await model.folderManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateFolder };
