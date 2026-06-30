const model = require("../../model/index");

const updateVisitorCategory = async (id, payload) => {
  const data = await model.visitorCategoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateVisitorCategory };
