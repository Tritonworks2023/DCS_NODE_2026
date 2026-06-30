const model = require("../../model/index");

const updateHouseType = async (id, payload) => {
  const data = await model.houseTypeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateHouseType };
