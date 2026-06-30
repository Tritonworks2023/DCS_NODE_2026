const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const utils = require("../../utils");
const { sendMessage } = require("../../helper");

const createNotice = async (payload) => {
  console.log("payload-----service111111", payload);
  const community = await model.communityManagementModel.findOne({
    _id: payload.community_id,
  });

  console.log("community111", community);
  payload.community = community;
  const pdfUrl = await utils.temp(payload);
  const data = await model.noticeModel.create({
    community_id: payload.community_id,
    view_to: payload.view_to,
    thumbnail: payload.thumbnail,
    title: payload.title,
    content: payload.content,
    document_url: pdfUrl,
    document_type: payload.notice_type,
    event_date: payload.event_date,
    notice_type: payload.notice_type,
    position: payload.position,
    name: payload.name,
    pdf_path: payload.pdf_path,
  });

  // 1. Populate notice view_to
  const record_populate = await model.noticeModel
    .findOne({ _id: new mongoose.Types.ObjectId(data._id) })
    .populate("view_to");
  console.log(record_populate, "================ populate record");
  // 2. Extract all user_type objectIds from populated data
  const allowedTypes = ["OWNER", "RESIDENT", "TENANT"];

  const filteredIds = record_populate.view_to
    .filter((item) => allowedTypes.includes(item.user_type))
    .map((item) => item._id);
  // 3. Fetch all users for those user types
  const users = await model.userMangemnetModel.find({
    user_type: { $in: filteredIds },
  });
  console.log(users.length, "================ length user");
  // 4. Send push notifications to all users
  for (const user of users) {
    const notify = {
      fb_token: user.fb_token,
      title: "📢 New Notice",
      body: `Hi ${user.resident_name}, you have a new notice from management`,
    };

    await sendMessage(notify, utils.service_account.CONNECT);
  }

  return pdfUrl;
};
module.exports = { createNotice };
