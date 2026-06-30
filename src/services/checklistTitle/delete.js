const model = require("../../model/index");

const deleteChecklistTitle = async (id) => {
  const data = await model.checkListTitleModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteChecklistTitle };
