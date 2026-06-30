const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const createChecklist = async (payload) => {
  const exist = await model.checklistModel.findOne({
    community_id: payload.community_id,
    checklist_code: payload.checklist_code,
    field_name: payload.field_name,
  });
  if (exist) {
    throw new Error(errorMsg.DATA_ALREADY_EXISTS);
  }
  const data = await model.checklistModel.create({ ...payload });
  return data;
};
module.exports = { createChecklist };
