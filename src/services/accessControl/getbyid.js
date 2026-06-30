const model = require("../../model/index");

const getAccessById = async (id) => {
  const data = await model.accessControlModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getAccessById };
