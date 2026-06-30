const { default: mongoose } = require("mongoose");
const { sendMessage } = require("../../helper");
const model = require("../../model/index");
const { service_account } = require("../../utils");

const createRegularVisitor = async (payload) => {
  const data = await model.regularVisitorsModel.create({ ...payload });
  const getUserId = await model.regularVisitorsModel
    .findOne({
      community_user_id: new mongoose.Types.ObjectId(data.community_user_id), // changed flat_id to _id as per mani
    })
    .populate("community_user_id");
  console.log("data.community_user_id", data.community_user_id);
  console.log("getUserId", getUserId);
  // send push notification
  const notify = {
    fb_token: getUserId.fb_token,
    title: "📢 Visitor Alert",
    body: `Hi ${getUserId.resident_name},\n\nYour ${data.role.toLowerCase()} ${
      data.visitor_name
    } has arrived.`,
  };

  await sendMessage(notify, service_account.CONNECT);

  return data;
};
module.exports = { createRegularVisitor };
