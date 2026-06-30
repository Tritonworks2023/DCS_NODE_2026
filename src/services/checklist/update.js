const model = require("../../model/index");

const updateCheckList = async (id, payload) => {
  const data = await model.checklistModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCheckList };
