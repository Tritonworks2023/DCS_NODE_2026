const model = require("../../model/index");

const updateCategory = async (id, payload) => {
  const data = await model.categoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCategory };
