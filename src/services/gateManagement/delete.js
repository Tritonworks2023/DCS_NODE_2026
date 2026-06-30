const model = require("../../model/index");

const deleteGate = async (id) => {
  const data = await model.communityGateType.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteGate };
