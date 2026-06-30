const model = require("../../model/index");

const updatePet = async (id, payload) => {
  const data = await model.petManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatePet };
