const model = require("../../model/index");

const getCheckListTitle = async (id) => {
  const data = await model.checkListTitleModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCheckListTitle };
