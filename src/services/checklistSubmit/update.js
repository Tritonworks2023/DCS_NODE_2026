const { sendMessage } = require("../../helper");
const model = require("../../model/index");
const mongoose = require("mongoose");
const { service_account } = require("../../utils");

const updateSubmittedCheckList = async (id, payload) => {
  // if (payload.status && payload.status === "WAITING FOR APPROVAL") {
  //   const getManagerData = await model.userTypeModel.findOne({
  //     user_type: "MANAGER",
  //   });
  //   payload.approval_authority_designation = getManagerData._id;
  // }
  const data = await model.submitCheckListModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { ...payload }
  );
  // Fetch full details
  const getDetails = await model.submitCheckListModel
    .findOne({ _id: new mongoose.Types.ObjectId(id) })
    .populate("community_user_id")
    .populate("checklist_title_id");

  console.log(getDetails.status, "============== status for form");
  if (getDetails.status === "APPROVED") {
    console.log(getDetails, "================ detail form update ==========");
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: "📢 Booking Approved",
      body: `Hi ${getDetails.community_user_id.resident_name}, your booking for ${getDetails.checklist_title_id.title} confirmed`,
    };

    await sendMessage(notify, service_account.CONNECT);
  } else if (getDetails.status === "REJECTED") {
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: "📢 Booking Rejected",
      body: `Hi ${getDetails.community_user_id.resident_name}, your booking for "${getDetails.checklist_title_id.title}" is rejected.`,
    };

    await sendMessage(notify, service_account.CONNECT);
  } else if (getDetails.status === "CANCELLED") {
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: "📢 Booking Cancelled",
      body: `Hi ${getDetails.community_user_id.resident_name}, your booking for "${getDetails.checklist_title_id.title}" is cancelled`,
    };

    await sendMessage(notify, service_account.CONNECT);
  } else if (getDetails.status === "WAITING FOR APPROVAL") {
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: "📢 Booking waiting for approval",
      body: `Hi ${getDetails.community_user_id.resident_name}, your booking for "${getDetails.checklist_title_id.title}" is waiting for approval`,
    };

    await sendMessage(notify, service_account.CONNECT);
  }
  return data;
};
module.exports = { updateSubmittedCheckList };
