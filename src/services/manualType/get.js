const model = require("../../model/index");

const getManualType = async (id) => {
  const data = await model.manualTypeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getManualType };
