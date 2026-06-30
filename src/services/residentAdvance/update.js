const model = require("../../model/index");

const updateResidentAdv = async (id, payload) => {
  const data = await model.resident_advanceModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateResidentAdv };
