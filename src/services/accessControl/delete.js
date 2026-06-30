const model = require("../../model/index");

const deleteAccess = async (id) => {
  const data = await model.accessControlModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAccess };
