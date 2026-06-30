const model = require("../../model/index");

const getCheckList = async (id) => {
  const data = await model.checklistModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCheckList };
