const model = require("../../model/index");

const getGate = async (id) => {
  const data = await model.communityGateType.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getGate };
