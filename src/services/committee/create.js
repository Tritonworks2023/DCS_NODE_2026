const model = require("../../model/index");

const addMember = async (payload) => {
  const data = await model.commiteeMembersModel.create({ ...payload });
  return data;
};
module.exports = { addMember };
