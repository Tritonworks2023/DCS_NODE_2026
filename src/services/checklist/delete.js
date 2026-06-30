const model = require("../../model/index");

const deleteChecklist = async (id) => {
  const data = await model.checklistModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteChecklist };
