const model = require("../../model/index");

const deleteAd = async (id) => {
  const data = await model.advertisementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAd };
