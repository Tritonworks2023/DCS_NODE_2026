const model = require("../../model/index");

const getCategory = async (id) => {
  const data = await model.categoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCategory };
