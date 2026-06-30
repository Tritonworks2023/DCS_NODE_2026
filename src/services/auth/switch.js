const model = require("../../model/index");
const { errorMsg, checkPassword } = require("../../utils");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const switchEmployeeLogin = async (payload) => {
  const serachVariable = payload.phone_number.match(/[A-Z]/i)
    ? "emp_code"
    : "phone_number";
  const employeeExist = await model.employeeManagementModel
    .findOne({
      [serachVariable]: payload.phone_number,
      country_code: payload.country_code,
      community_id: payload.community_id,
    })
    .populate("staff_type");
  if (!employeeExist) throw new Error(errorMsg.USER_NOT_FOUND);
//   const comparePassword = await checkPassword(
//     payload.password,
//     employeeExist.password
//   );
//   if (!comparePassword) throw new Error(errorMsg.INCORRECT_PASSWORD);
  const updateFbToken = await model.employeeManagementModel.findOneAndUpdate(
    {
      _id: new ObjectId(employeeExist._id),
    },
    { $set: { fb_token: payload.fb_token } }
  );
  return employeeExist;
};

module.exports = { switchEmployeeLogin };
