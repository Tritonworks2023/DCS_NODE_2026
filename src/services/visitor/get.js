const model = require("../../model/index");

const getVisitor = async (id) => {
  const data = await model.visitorManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVisitor };
