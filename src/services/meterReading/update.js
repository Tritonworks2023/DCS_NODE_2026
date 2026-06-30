const model = require("../../model/index");

const updateReading = async (id, payload) => {
  const data = await model.waterMeterReadingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateReading };
