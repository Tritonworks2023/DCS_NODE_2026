const model = require("../../model/index");

const deleteCommittee = async (id) => {
  const data = await model.commiteeMembersModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteCommittee };
