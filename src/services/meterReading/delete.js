const model = require("../../model/index");

const deleteData = async (id) => {
  const data = await model.waterMeterReadingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteData };
