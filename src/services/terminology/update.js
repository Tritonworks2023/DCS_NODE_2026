const model = require("../../model/index");

const updateTerminology = async (id, payload) => {
  const data = await model.terminologyModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTerminology };
