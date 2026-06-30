const model = require("../../model/index");

const getCommitteeMember = async (id) => {
  const data = await model.commiteeMembersModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCommitteeMember };
