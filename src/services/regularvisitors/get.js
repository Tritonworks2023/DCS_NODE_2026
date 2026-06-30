const model = require("../../model/index");

const getRegularVisitor = async (id) => {
  const data = await model.regularVisitorsModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getRegularVisitor };
