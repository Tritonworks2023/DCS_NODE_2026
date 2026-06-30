const model = require("../../model/index");
const { encryptPassword } = require("../../utils");

/*const updateUser = async (id, payload) => {
  const data = await model.userMangemnetModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};*/

/*const updateUser = async (id, payload) => {
  // Filter payload to only include keys with non-undefined values
  const updatedPayload = Object.fromEntries(
    Object.entries(payload).filter(([_, value]) => value !== undefined)
  );

  // Update the user profile with only modified fields
  const data = await model.userMangemnetModel.findOneAndUpdate(
    { _id: id },
    { ...updatedPayload },
    { new: true } // Return the updated document
  );
  console.log("ServeiceUserData", data);
  return data;
};
*/
const updateUser = async (id, payload) => {
  // Filter payload to only include keys with non-undefined values
  /* const updatedPayload = Object.fromEntries(
    Object.entries(payload).filter(([_, value]) => value !== undefined)
  );*/
  const updatedPayload = Object.fromEntries(
    Object.entries(payload).filter(
      ([_, value]) => value !== undefined && value !== ""
    )
  );
  //console.log("Filtered Payload:", updatedPayload);
  if (payload.profile_image === "") {
    updatedPayload.profile_image = ""; // explicitly set to empty string
  }
  if (payload.password) {
    const encryptedPassword = await encryptPassword(payload.password);
    updatedPayload.password = encryptedPassword;
  }

  // Update the user profile with only modified fields
  const data = await model.userMangemnetModel.findOneAndUpdate(
    { _id: id },
    { ...updatedPayload },
    { new: true } // Return the updated document
  );
  console.log("ServeiceUserData", data);
  return data;
};

module.exports = { updateUser };
