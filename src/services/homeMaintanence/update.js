const model = require("../../model/index");

const updateHomeMaintanence = async (id, payload) => {
  const data = await model.homeMaintanenceModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateHomeMaintanence };
