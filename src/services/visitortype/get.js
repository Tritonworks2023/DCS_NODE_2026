const model = require("../../model/index");

const getVisitorType = async (id) => {
  const data = await model.visitorTypeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getVisitorType };
