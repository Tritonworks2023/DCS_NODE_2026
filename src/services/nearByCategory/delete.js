const model = require("../../model/index");

const deleteNearByCategory = async (id) => {
  const data = await model.nearByCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteNearByCategory };
