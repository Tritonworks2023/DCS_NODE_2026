const { default: mongoose } = require("mongoose");
const { sendMessage } = require("../../helper/notification");
const model = require("../../model/index");
const utils = require("../../utils");
const moment = require("moment-timezone");
const { createWhatsappMessage } = require("../../helper/whatsapp");

const createVisitor = async (payload, loggedUser) => {
  let data;
  payload.visitor_entry_date_time = payload.visitor_entry_time
    ? new Date(payload.visitor_entry_time)
    : null;
  payload.visitor_exit_date_time = payload.visitor_exit_time
    ? new Date(payload.visitor_exit_time)
    : null;
  if (
    payload.created_by_model === "user" ||
    payload.created_by_model === "employee_management"
  ) {
    const getUserId = await model.userMangemnetModel
      .findOne({
        _id: new mongoose.Types.ObjectId(payload.community_user_id), // changed flat_id to _id as per mani
      })
      .populate("flat_id");
    console.log("payload.community_user_id", payload.community_user_id);
    console.log("getUserId", getUserId);
    if (getUserId) {
      payload.community_user_id = getUserId._id;
    }

    data = await model.visitorManagementModel.create({ ...payload });
    const obj = {
      _id: data._id,
    };
    const qrCode = await utils.qrcodeGenerator(JSON.stringify(obj));
    const saveQrCodeAsurl = await utils.saveBase64AsImage(
      qrCode,
      Date.now() + ".png"
    );
    const templateParams = {
      visitor_name: payload.visitor_name,
      user_name: getUserId.resident_name,
      flat: getUserId.flat_id.flat_no || "",
      time: payload.visitor_entry_time,
      url: saveQrCodeAsurl,
      countryCode: payload.country_code,
      phoneNo: payload.visitor_phone_no,
    };

    await model.visitorManagementModel.findOneAndUpdate(
      { _id: data._id },
      { $set: { visitor_qr_code: qrCode, qr_code_url: saveQrCodeAsurl } }
    );

    await createWhatsappMessage(templateParams);

    // added push notification
    const notify = {
      fb_token: getUserId.fb_token,
      body: `Hi ${getUserId.resident_name},You Have a new Visitor ${payload.visitor_name}`,
      title: "Visitor Registration",
    };
    if (payload.created_by_model === "employee_management") {
      const sendNotification = await sendMessage(
        notify,
        utils.service_account.CONNECT
      );
    }

    return data;
  } else {
    const record = {
      community_id: payload.community_id,
      community_user_id: payload.community_user_id,
      visitor_name: payload.visitor_name,
      visitor_photo: payload.visitor_photo,
      visitor_phone_no: payload.visitor_phone_no,
      country_code: payload.country_code, // Default to +60 if not provided
      visitor_proof_doc: payload.visitor_proof_doc || "",
      visitor_vehicle_no: payload.visitor_vehicle_no || "",
      visitor_type: payload.visitor_type || "",
      visitor_entry_time: payload.visitor_entry_time || "",
      visitor_entry_date_time: payload.visitor_entry_date_time || null,
      visitor_exit_time: payload.visitor_exit_time || "",
      visitor_exit_date_time: payload.visitor_exit_date_time || null,
      created_by: payload.created_by,
      created_by_model: payload.created_by_model,
      is_entered: payload.is_entered,
      is_exited: payload.is_exited,
      visitor_qr_code: "",
      status: payload.status || "pending",
      is_visitor_approved: payload.is_visitor_approved || false,
      visitor_role: payload.visitor_role || "personal visitor",
      visitor_ic: payload.visitor_ic || "",
      sub_visitors: payload.sub_visitors || [],
      time_limit: payload.time_limit || "",
      pass_no: payload.pass_no || "",
    };
    data = await model.visitorManagementModel.create({ ...record });
    const notify = {
      fb_token: loggedUser.fb_token,
      title: "You Have a new Visitor",
      body: "",
    };
    const sendNotification = await sendMessage(notify);
    const saveNotification = await model.notificationsModel.create({
      community_id: payload.community_id,
      user_id: payload.community_user_id,
      title: notify.title,
      description: notify.body,
    });
    return data;
  }
};
module.exports = { createVisitor };
