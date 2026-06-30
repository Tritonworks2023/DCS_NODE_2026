const model = require("../../model/index");

const updateManualType = async (id, payload) => {
  const data = await model.manualTypeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateManualType };
