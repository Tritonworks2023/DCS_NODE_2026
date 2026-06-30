const model = require("../../model/index");
const { errorMsg, encryptPassword } = require("../../utils");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const countData = async (payload) => {
  const petCount = await model.petManagementModel
    .find({
      communityId: new ObjectId(payload.communityId),
      user_id: new ObjectId(payload.user_id),
      is_active: true,
    })
    .countDocuments();
  const vehicleCount = await model.vehicleManagementModel
    .find({
      communityId: new ObjectId(payload.communityId),
      user_id: new ObjectId(payload.user_id),
      is_active: true,
    })
    .countDocuments();
  const familyCount = await model.userMangemnetModel
    .find({
      community_id: new ObjectId(payload.communityId),
      createdBy: new ObjectId(payload.user_id),
      is_active: true,
    })
    .countDocuments();
  const employeeCount = await model.employeeManagementModel
    .find({
      community_id: new ObjectId(payload.communityId),
      created_by: new ObjectId(payload.user_id),
      is_active: true,
    })
    .countDocuments();
  return { petCount, vehicleCount, familyCount, employeeCount };
};
module.exports = { countData };
