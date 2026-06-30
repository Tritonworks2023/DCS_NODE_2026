const model = require("../../model/index");

const getData = async (id) => {
  const data = await model.waterMeterReadingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getData };
