const model = require("../../model/index");

const updateBillCategory = async (id, payload) => {
  const data = await model.billCategoriesModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateBillCategory };
