const model = require("../../model/index");

const createRole = async (payload) => {
  const data = await model.roleModel.create({ ...payload });
  return data;
};
module.exports = { createRole };
