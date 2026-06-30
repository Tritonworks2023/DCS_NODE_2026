const model = require("../../model/index");

const updateCheckListTitle = async (id, payload) => {
  const data = await model.checkListTitleModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCheckListTitle };
