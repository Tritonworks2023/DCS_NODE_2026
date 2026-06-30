const model = require("../../model/index");

const getHouseType = async (id) => {
  const data = await model.houseTypeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getHouseType };
