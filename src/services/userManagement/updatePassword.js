const model = require("../../model/index");
const { encryptPassword } = require("../../utils");
const mongoose = require("mongoose");

const updatePassword = async (id, payload) => {
  const encryptedPassword = await encryptPassword(payload.password);

  const orConditions = [
    { resident_contact_no: id }, // phone number case
  ];

  if (mongoose.Types.ObjectId.isValid(id)) {
    orConditions.push({ _id: id }); // only if valid ObjectId
  }

  const data = await model.userMangemnetModel.findOneAndUpdate(
    { $or: orConditions },
    { $set: { password: encryptedPassword } },
    { new: true }
  );
  return data;
};
module.exports = { updatePassword };
