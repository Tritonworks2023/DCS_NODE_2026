const model = require("../../model/index");

const getExpence = async (id) => {
  const data = await model.expenceManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getExpence };
