const model = require("../../model/index");

const getHomeMaintanence = async (id) => {
  const data = await model.homeMaintanenceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getHomeMaintanence };
