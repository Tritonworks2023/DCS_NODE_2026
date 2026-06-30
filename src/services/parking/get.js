const model = require("../../model/index");

const getParking = async (id) => {
  const data = await model.parkingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getParking };
