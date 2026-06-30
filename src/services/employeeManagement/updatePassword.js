const model = require("../../model/index");
const { encryptPassword } = require("../../utils");

const updatePassword = async (id, payload) => {
  const encryptedPassword = await encryptPassword(payload.password);

  const data = await model.employeeManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { password: encryptedPassword } }
  );
  return data;
};
module.exports = { updatePassword };
