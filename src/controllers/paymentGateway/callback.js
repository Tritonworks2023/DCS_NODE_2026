const { billplz, sendMessage } = require("../../helper/index");
const billplzCallbackModel = require("../../model/billplz_callback.model");
const invoiceModel = require("../../model/invoice.model");
const visitorParkingBookingModel = require("../../model/visitor_parking_booking.model");
const submittedChecklistModel = require("../../model/submitCheckList.model");
const {
  paymentStatus,
  bookingStatus,
  service_account,
} = require("../../utils");

const callBack = async (req, res, next) => {
  try {
    console.log(
      req.body,
      "================== call back from billplz ==================="
    );
    if (req.body.paid === "true") {
      const billplzId = req.body.id;

      // Run both updates in parallel
      const [invoiceUpdate, visitorUpdate, checklistUpdate] = await Promise.all(
        [
          invoiceModel.updateOne(
            { billplz_id: billplzId },
            { $set: { status: "Paid", is_payment_approved: true } }
          ),
          visitorParkingBookingModel.updateOne(
            { billplz_id: billplzId },
            {
              $set: {
                payment_status: paymentStatus.paid,
                booking_status: bookingStatus.booked,
              },
            }
          ),
          submittedChecklistModel.updateOne(
            { billplz_bill_id: billplzId },
            {
              $set: {
                payment_status: paymentStatus.paid,
              },
            }
          ),
        ]
      );
      if (visitorUpdate.modifiedCount > 0) {
        console.log("Visitor booking confirmed → sending notification");

        // Fetch user & booking details
        const booking = await visitorParkingBookingModel
          .findOne({ billplz_id: billplzId })
          .populate("community_user_id");

        if (booking && booking.community_user_id?.fb_token) {
          const notify = {
            fb_token: booking.community_user_id.fb_token,
            title: "Visitor Parking Confirmed",
            body: `Hi ${booking.community_user_id.resident_name}, your visitor parking booking for ${booking.visitor_name} has been successfully confirmed.`,
          };

          // Send notification
          await sendMessage(notify, service_account.CONNECT);
        }
      }

      console.log(`✅ Payment marked as Paid for Billplz ID: ${billplzId}`);
    }
    const data = await billplzCallbackModel.create(req.body);

    return res.json({
      Status: "Success",
      Message: "Call back Data",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { callBack };
