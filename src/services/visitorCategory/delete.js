const model = require("../../model/index");

const deleteVisitorCategory = async (id) => {
  const data = await model.visitorCategoryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVisitorCategory };
