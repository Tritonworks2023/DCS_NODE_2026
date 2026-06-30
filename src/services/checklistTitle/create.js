const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const createChecklistTitle = async (payload) => {
  const exist = await model.checkListTitleModel.findOne({ code: payload.code });
  if (exist) {
    throw new Error(errorMsg.DATA_ALREADY_EXISTS);
  }
  const data = await model.checkListTitleModel.create({ ...payload });
  return data;
};
module.exports = { createChecklistTitle };
