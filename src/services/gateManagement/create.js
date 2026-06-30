const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const createGate = async (payload) => {
  let data;
  const existGate = await model.communityGateType.findOne({
    community_id: payload.community_id,
    gate_no: payload.gate_no,
    gate_type: payload.gate_type,
  });
  if (existGate) {
    return errorMsg.GATE_ALREADY_EXIST;
  } else {
    data = await model.communityGateType.create({ ...payload });
  }
  return data;
};
module.exports = { createGate };
