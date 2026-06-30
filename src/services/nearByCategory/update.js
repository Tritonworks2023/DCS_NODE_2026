const model = require("../../model/index");

const updateNearByCategory = async (id, payload) => {
  const data = await model.nearByCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateNearByCategory };
