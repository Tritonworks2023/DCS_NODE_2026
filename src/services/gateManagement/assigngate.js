const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const assignGate = async (payload) => {
  let data;
  const existGate = await model.communityGateType.findOne({
    community_id: payload.community_id,
    _id: payload.gate_id,
  });
  const ifAssigned = await model.assignGateModel.findOne({
    community_id: payload.community_id,
    gate_id: payload.gate_id,
    security_id: payload.security_id,
    date: { $in: payload.date },
  });
  if (!existGate) {
    throw new Error(errorMsg.GATE_NOT_EXIST);
  } else if (ifAssigned) {
    throw new Error(errorMsg.GATE_ALREADY_ASSIGNED);
  } else {
    data = await model.assignGateModel.create({ ...payload });
  }
  return data;
};
module.exports = { assignGate };
