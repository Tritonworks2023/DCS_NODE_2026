const model = require("../../model/index");
const { errorMsg, checkPassword } = require("../../utils");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const superAdminLogin = async (payload) => {
  const employeeExist = await model.superAdminModel
    .findOne({
      $or: [{ phone_number: payload.user_name }, { email: payload.user_name }],
    })
  if (!employeeExist) throw new Error(errorMsg.USER_NOT_FOUND);
  const comparePassword = await checkPassword(
    payload.password,
    employeeExist.password
  );
  if (!comparePassword) throw new Error(errorMsg.INCORRECT_PASSWORD);
  const updateFbToken = await model.superAdminModel.findOneAndUpdate(
    {
      _id: new ObjectId(employeeExist._id),
    },
    { $set: { fb_token: payload.fb_token } }
  );
  return employeeExist;
};

module.exports = { superAdminLogin };
