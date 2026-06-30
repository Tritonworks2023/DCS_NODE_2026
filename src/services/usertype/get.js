const model = require("../../model/index");

const getuserType = async (id) => {
  const data = await model.userTypeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getuserType };
