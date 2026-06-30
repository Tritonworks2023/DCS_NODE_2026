const model = require("../../model/index");

const getResidentAdv = async (id) => {
  const data = await model.resident_advanceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getResidentAdv };
