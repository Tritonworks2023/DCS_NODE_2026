const model = require("../../model/index");

const updateAd = async (id, payload) => {
  const data = await model.advertisementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateAd };
