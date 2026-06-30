const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const vendorById = async (id) => {
  const data = await model.vendorManagementModel
    .findOne({
      _id: id,
      is_active: true,
    })
    .populate("community_id", "communinity_name")
    .populate("vendor_type", "visitor_type")
    .populate("community_user_id", "resident_name resident_contact_no")
    .populate("community_user_flat_id", "terminology_no floor_no flat_no");

  return data;
};
module.exports = { vendorById };
