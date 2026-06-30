const model = require("../../model/index");

const getPet = async (id) => {
  const data = await model.petManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getPet };
