const model = require("../../model/index");

const getSubmittedCheckList = async (id) => {
  const data = await model.submitCheckListModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getSubmittedCheckList };
