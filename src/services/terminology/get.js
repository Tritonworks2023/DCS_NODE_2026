const model = require("../../model/index");

const terminologyById = async (id) => {
  const data = await model.terminologyModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { terminologyById };
