const model = require("../../model/index");

const deleteVisitorType = async (id) => {
  const data = await model.visitorTypeModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVisitorType };
