const model = require("../../model/index");

const getNearBycategory = async (id) => {
  const data = await model.nearByCategoryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getNearBycategory };
