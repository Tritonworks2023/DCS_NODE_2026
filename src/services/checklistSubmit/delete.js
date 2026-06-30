const model = require("../../model/index");

const deleteSubmittedChecklist = async (id) => {
  const data = await model.submitCheckListModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteSubmittedChecklist };
