const model = require("../../model/index");

const getBillCategory = async (id) => {
  const data = await model.billCategoriesModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getBillCategory };
