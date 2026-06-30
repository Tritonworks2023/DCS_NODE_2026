const model = require("../../model/index");

const deleteHouseType = async (id) => {
  const data = await model.houseTypeModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteHouseType };
