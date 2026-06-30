//const { default: mongoose } = require("mongoose");
const mongoose = require("mongoose");
const model = require("../../model/index");
//const ObjectId = mongoose.Types.ObjectId;

const userById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid user ID format");
  }
  console.log("userById", id);

  const user = await model.userMangemnetModel

    .findOne({
      $or: [{ _id: id }, { flat_id: id }],
      is_active: true,
    })
    .populate("flat_id")
    .populate(
      "community_id",
      "communinity_name community_address flat_terminology sub_terminology"
    )
    .populate("user_type", "user_type")
    .populate("parking_slot_id", "parking.parking_slot")
    .lean(); // use lean so we can modify the result

  console.log("user", user);

  // user exist

  if (!user) {
    throw new Error("User Not Found");
  }
/*
  const getFlatdetails = await model.flatManagementModel.findOne(
    { _id: new mongoose.Types.ObjectId(user.flat_id._id) },
    { terminology: 1, sub_terminology_id: 1 } // projection to select only these fields
  );

  console.log("getFlatdetails", getFlatdetails);

  // fetch terminology_name based on flat_terminology ID
  const terminologyData = await model.terminologyModel
    .findById(getFlatdetails.terminology)
    .select(" _id terminology_name");
  console.log("terminologyData", terminologyData);

  const subtermologyData = await model.subtermologyModel
    .findById(getFlatdetails.sub_terminology_id)
    .select("sub_terminology_name");

  console.log("subtermologyData", subtermologyData);

  if (user.flat_id) {
    if (terminologyData) {
      user.flat_id.terminology_name = terminologyData.terminology_name;
    }
    if (subtermologyData) {
      user.flat_id.sub_terminology_name = subtermologyData.sub_terminology_name;
    }
  }

  */

  return user;
};

module.exports = { userById };
