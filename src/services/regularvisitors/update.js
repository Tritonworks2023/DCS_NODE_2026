const { default: mongoose } = require("mongoose");
const { sendMessage } = require("../../helper");
const model = require("../../model/index");
const { service_account } = require("../../utils");

const updateRegularVisitor = async (id, payload) => {
  const data = await model.regularVisitorsModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  if (payload.visitor_check_out?.length > 0) {
    const getUserId = await model.regularVisitorsModel
      .findOne({
        _id: new mongoose.Types.ObjectId(id), // changed flat_id to _id as per mani
      })
      .populate("community_user_id");
    console.log("data.community_user_id", data.community_user_id);
    console.log("getUserId", getUserId);
    // send push notification
    const notify = {
      fb_token: getUserId.fb_token,
      title: "📢 Visitor Alert",
      body: `Hi ${
        getUserId.resident_name
      },\n\nYour ${data.role.toLowerCase()} ${data.visitor_name} has exited.`,
    };

    await sendMessage(notify, service_account.CONNECT);
  }
  return data;
};
module.exports = { updateRegularVisitor };
