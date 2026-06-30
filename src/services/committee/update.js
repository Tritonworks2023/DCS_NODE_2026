const model = require("../../model/index");

const updateCommiteeMember = async (id, payload) => {
  const data = await model.commiteeMembersModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCommiteeMember };
