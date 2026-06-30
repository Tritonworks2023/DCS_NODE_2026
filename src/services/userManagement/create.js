const model = require("../../model/index");
const { errorMsg, encryptPassword } = require("../../utils");
const mongoose = require("mongoose");

const createUser = async (payload) => {
  payload.id_admin_approved = // set to false for family members
    payload.createdBy && mongoose.Types.ObjectId.isValid(payload.createdBy)
      ? false
      : true;
  // if contact number is not empty then need to check for existing number    -- handled as per mani request on 14-01-2026
  if (payload.resident_contact_no && payload.resident_contact_no != "") {
    const userExist = await model.userMangemnetModel.findOne({
      resident_contact_no: payload.resident_contact_no,
      country_code: payload.country_code, // Default to +60 if not provided
    });
    if (userExist) {
      throw new Error(errorMsg.NUMBER_ALREADY_EXIST);
    }
  }

  const encryptedPassword = await encryptPassword(payload.password);
  payload.password = encryptedPassword;
  const data = await model.userMangemnetModel.create({ ...payload });
  return data;
};
module.exports = { createUser };
