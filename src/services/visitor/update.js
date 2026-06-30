const utils = require("../../utils/index");
const { sendMessage } = require("../../helper");
const { exitWhatsappMessage } = require("../../helper/whatsapp");
const model = require("../../model/index");
const mongoose = require("mongoose");

const updateVisitor = async (id, payload) => {
  const data = await model.visitorManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload },
    { new: true }
  );
  const getUserId = await model.userMangemnetModel
    .findOne({
      _id: new mongoose.Types.ObjectId(data.community_user_id), // changed flat_id to _id as per mani
    })
    .populate("flat_id");
  console.log("payload.community_user_id", data.community_user_id);
  console.log("getUserId", getUserId);
  if (payload.is_entered) {
    // added push notification
    const notify = {
      fb_token: getUserId.fb_token,
      body: `Your visitor ${data.visitor_name} has entered after QR verification`,
      title: "Visitor Successfully Checked In",
    };
    const sendNotification = await sendMessage(
      notify,
      utils.service_account.CONNECT
    );
  }
  if (payload.is_exited) {
    const getUserId = await model.userMangemnetModel.findOne({
      _id: new mongoose.Types.ObjectId(data.community_user_id),
    });
    console.log("getUserId", getUserId);
    if (getUserId) {
      data.community_user_name = getUserId.resident_name;
    }
    console.log("data", data);
    // added push notification
    const notify = {
      fb_token: getUserId.fb_token,
      body: `Your visitor ${data.visitor_name} has exited after QR verification`,
      title: "Visitor Successfully Checked Out",
    };
    const sendNotification = await sendMessage(
      notify,
      utils.service_account.CONNECT
    );
    await exitWhatsappMessage(data, getUserId);
  }
  return data;
};
module.exports = { updateVisitor };
