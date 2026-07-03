const { sendMessage, service_account } = require("../../helper");
const model = require("../../model/index");

// const updateVisitorParkingBooking = async (id, payload) => {
//   const data = await model.visitorParkingBookingModel.findOneAndUpdate(
//     { _id: id },
//     { ...payload }
//   );
//   return data;
// };

// const service_account = {
//   MANAGER: "dcs-maju-468b3-firebase-adminsdk-fbsvc-9549f0fbf3",
//   CONNECT: "hive-connect-8a75d-firebase-adminsdk-fbsvc-a4cee211eb",
// };

const updateVisitorParkingBooking = async (id, payload) => {
  console.log("payload", payload);

  // Update the booking record and return the updated document
  const data = await model.visitorParkingBookingModel.findOneAndUpdate(
    { _id: id },
    { ...payload },
    { new: true }, // get updated document
  );

  // Populate user and community references
  const getDetails = await model.visitorParkingBookingModel
    .findOne({ _id: id })
    .populate("community_user_id") // user model
    .populate("community_id");

  console.log("getDetails", getDetails);

  let actionMessage = "";
  let title = "";

  if (payload.is_entered === true) {
    actionMessage = "entered the parking";
    title = "📢 Visitor Parking Entry"; // ✅ assign with =
  } else if (payload.is_exited === true) {
    actionMessage = "exited the parking";
    title = "📢 Visitor Parking Exit"; // ✅ assign with =
  }

  if (actionMessage) {
    const notify = {
      fb_token: getDetails.community_user_id.fb_token,
      title: title,
      body: `Hi ${getDetails.community_user_id.resident_name}, visitor '${getDetails.visitor_name}' has ${actionMessage}.`,
    };

    await sendMessage(notify, service_account.CONNECT);
  }

  return data;
};

module.exports = { updateVisitorParkingBooking };
