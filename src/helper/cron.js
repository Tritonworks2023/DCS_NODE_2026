const cron = require("node-cron");
const model = require("../model/index");
// const moment = require("moment");
const { sendMessage } = require("./notification");
const { sendMailNotification } = require("./mailservice");
const { sendSMS } = require("./sms");
const mongoose = require("mongoose");
const {
  invoiceTemplate,
  invoiceIssuePeriod,
  errorMsg,
  generatePayslip,
  service_account,
} = require("../utils/index");
const axios = require("axios");
const { readEmail } = require("./emailReader");
const { bookingStatus } = require("../utils/enum");
const moment = require("moment-timezone");

// 🔹 Daily Interest Calculation Function
function calculateDailyInterest(principal, annualRate, dueDays) {
  const rateDecimal = annualRate / 100; // e.g. 10% → 0.10
  const dailyRate = rateDecimal / 365; // 365 days per year
  const totalInterest = principal * dailyRate * dueDays;
  return Number(totalInterest.toFixed(2)); // round to 2 decimals
}

const runCron = async () => {
  // send remainder for contract renewal to vendors

  cron.schedule("0 0 * * *", async () => {
    const vendorData = await model.vendorManagementModel.find();
    // const userData = await model.userMangemnetModel.find();
    // const securityData = await model.securityManagementModel.find();

    // const record = [vendorData, userData, securityData];

    for (const iterator of vendorData) {
      const dateFromDb = moment(iterator.contract_end_date).format(
        "YYYY-MM-DD"
      );
      const currentDate = moment().format("YYYY-MM-DD");
      const difference = moment(dateFromDb).diff(moment(currentDate), "days");
      if (difference <= 30 && difference !== 0) {
        await sendMailNotification(
          iterator.email,
          "Remainder",
          `Your Contract Ends on ${dateFromDb.toLocaleString()}`
        );
        await sendSMS(
          `Your Contract Ends on ${dateFromDb.toLocaleString()}`,
          "+918667661528"
        );
      }
      if (difference === 0) {
        await sendMailNotification(
          iterator.email,
          "Remainder",
          `Your Contract Ends. Please renew`
        );
        await sendSMS(`Your Contract Ends. Please renew`, "+918667661528");
      }
    }
    console.log("running a task every minute");
  });

  // send generated invoice template based on period
  const data = await model.invoiceTemplateModel.find({});

  cron.schedule("0 0 * * *", async () => {
    const data = await model.invoiceTemplateModel.find({});
    const userRecords = [];

    const currentDate = moment();

    // start date of the month
    const startOfMonth = moment().startOf("month");

    // start of the week
    const startOfWeek = moment().startOf("week").add(1, "days");

    //start of the quarter date
    const startOfQuarter = moment().startOf("quarter");

    //start of the year
    const startOfYear = moment().startOf("year");

    for (const iterator of data) {
      if (
        iterator.issue_period === invoiceIssuePeriod.weekly &&
        currentDate.format("YYYY-MM-DD") === startOfWeek.format("YYYY-MM-DD")
      ) {
        for (const itr of iterator.user_type) {
          const recordByUserType = await model.userMangemnetModel.find({
            user_type: new mongoose.Types.ObjectId(itr),
          });
          userRecords.push(recordByUserType);
        }
        const flattendArray = userRecords.flat();
        for (const el of flattendArray) {
          const createInvoice = await model.invoiceModel.create({
            ...iterator,
          });
          const finalTemplate = await invoiceTemplate(iterator);
          await sendMailNotification(
            el.email,
            "Invoice Remainder",
            null,
            finalTemplate
          );
        }
      } else if (
        iterator.issue_period === invoiceIssuePeriod.monthly &&
        currentDate.format("YYYY-MM-DD") === startOfMonth.format("YYYY-MM-DD")
      ) {
        for (const itr of iterator.user_type) {
          const recordByUserType = await model.userMangemnetModel.find({
            user_type: new mongoose.Types.ObjectId(itr),
          });
          userRecords.push(recordByUserType);
        }
        const flattendArray = userRecords.flat();
        for (const el of flattendArray) {
          const finalTemplate = await invoiceTemplate(iterator);
          await sendMailNotification(
            el.email,
            "Invoice Remainder",
            null,
            finalTemplate
          );
        }
      } else if (
        iterator.issue_period === invoiceIssuePeriod.quarterly &&
        currentDate.format("YYYY-MM-DD") === startOfQuarter.format("YYYY-MM-DD")
      ) {
        for (const itr of iterator.user_type) {
          const recordByUserType = await model.userMangemnetModel.find({
            user_type: new mongoose.Types.ObjectId(itr),
          });
          userRecords.push(recordByUserType);
        }
        const flattendArray = userRecords.flat();
        for (const el of flattendArray) {
          const finalTemplate = await invoiceTemplate(iterator);
          await sendMailNotification(
            el.email,
            "Invoice Remainder",
            null,
            finalTemplate
          );
        }
      } else if (
        iterator.issue_period === invoiceIssuePeriod.quarterly &&
        currentDate.format("YYYY-MM-DD") === startOfQuarter.format("YYYY-MM-DD")
      ) {
        for (const itr of iterator.user_type) {
          const recordByUserType = await model.userMangemnetModel.find({
            user_type: new mongoose.Types.ObjectId(itr),
          });
          userRecords.push(recordByUserType);
        }
        const flattendArray = userRecords.flat();
        for (const el of flattendArray) {
          const finalTemplate = await invoiceTemplate(iterator);
          await sendMailNotification(
            el.email,
            "Invoice Remainder",
            null,
            finalTemplate
          );
        }
      } else if (
        iterator.issue_period === invoiceIssuePeriod.annual &&
        currentDate.format("YYYY-MM-DD") === startOfYear.format("YYYY-MM-DD")
      ) {
        for (const itr of iterator.user_type) {
          const recordByUserType = await model.userMangemnetModel.find({
            user_type: new mongoose.Types.ObjectId(itr),
          });
          userRecords.push(recordByUserType);
        }
        const flattendArray = userRecords.flat();
        for (const el of flattendArray) {
          const finalTemplate = await invoiceTemplate(iterator);
          await sendMailNotification(
            el.email,
            "Invoice Remainder",
            null,
            finalTemplate
          );
        }
      }
    }
  });
};

const triggerNotificationCron = () => {
  // Adjust the URL to your actual backend
  const API_URL = `${process.env.BASE_URL}/api/notification/notify`;
  console.log("Notification API URL:", API_URL);
  // Run every minute (change to every 10 sec if needed)
  cron.schedule("*/1 * * * *", async () => {
    try {
      console.log("🚀 Triggering /api/notify...");
      const res = await axios.post(API_URL, {});
      console.log("✅ Response:", res.data);
    } catch (err) {
      console.error("❌ Failed to trigger notification API:", err.message);
    }
  });
};

const triggerAttendanceSyncCron = () => {
  const BASE_URL = process.env.BASE_URL;
  const API_URL = `${BASE_URL}/api/attendance/sync`;

  console.log("Attendance Sync API URL:", API_URL);

  // Run every day at 9:00 PM
  cron.schedule("0 22 * * *", async () => {
    try {
      console.log("🚀 Triggering /api/attendance/sync at 10:00 PM...");

      // Example query parameters
      const params = {
        community_id: "68cd9480f3a0c6b017d0c898",
        date: moment().format("YYYY-MM-DD"),
      };

      const res = await axios.get(API_URL, { params });
      console.log("✅ Response:", res.data);
    } catch (err) {
      console.error("❌ Failed to trigger attendance sync API:", err.message);
    }
  });
};

const monitorEmailInbox = () => {
  // 🕒 Schedule cron job — runs every minute
  //
  cron.schedule("* * * * *", () => {
    console.log("⏰ Cron triggered — checking new emails...");
    readEmail();
  });
};

// Run every 2 seconds to release hold slot
cron.schedule("*/2 * * * * *", async () => {
  const now = new Date();
  const tenMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000); // 10 min ago

  try {
    const result = await model.amenityAvailabilityModel.updateMany(
      { "slot_timing.hold_time": { $lte: tenMinutesAgo } },
      {
        $set: {
          "slot_timing.$[elem].hold_status": false,
          "slot_timing.$[elem].hold_time": null,
        },
      },
      {
        arrayFilters: [{ "elem.hold_time": { $lte: tenMinutesAgo } }],
      }
    );

    if (result.modifiedCount > 0) {
      console.log(`✅ ${result.modifiedCount} assets released after 10 min`);
    }
  } catch (err) {
    console.error("❌ Error updating expired holds:", err);
  }
});

// cancel booking if not user appeared

cron.schedule("*/2 * * * * *", async () => {
  try {
    console.log("⏰ Running Auto-Cancel Booking Job...");

    const now = moment.tz("Asia/Kuala_Lumpur");
    const currentTimeOnly = moment(now.format("HH:mm"), "HH:mm");

    console.log(now.format("YYYY-MM-DD HH:mm:ss"), "🕒 Full current time");
    console.log(currentTimeOnly.format("HH:mm"), "⌛ Time only");

    // 1️⃣ Get today's active bookings where user hasn't appeared yet
    const todaysBookings = await model.amenityBookingModel.find({
      booking_status: bookingStatus.booked,
      is_appeared: false,
      booking_date: {
        $gte: now.clone().startOf("day").toDate(),
        $lte: now.clone().endOf("day").toDate(),
      },
      is_active: true,
    });

    if (!todaysBookings.length) return;

    for (const booking of todaysBookings) {
      // each booking can have multiple slots like ["16:00", "17:00"]
      const firstSlot = booking.slot_time[0];

      // Convert slot time into a moment (time-only)
      const slotStart = moment(firstSlot, "HH:mm");
      const slotEndWithBuffer = slotStart.clone().add(10, "minutes");

      console.log(firstSlot, "🎯 Slot start time");
      console.log(
        currentTimeOnly.isAfter(slotEndWithBuffer),
        "⏳ Is after 10 minutes?"
      );

      // ✅ Only compare the HH:mm parts
      if (currentTimeOnly.isAfter(slotEndWithBuffer)) {
        console.log(
          `❌ Auto-cancelling booking ${booking._id} — missed slot ${firstSlot}`
        );

        // 2️⃣ Cancel the booking
        const auto_cancel = await model.amenityBookingModel.updateOne(
          { _id: booking._id },
          {
            $set: {
              booking_status: bookingStatus.cancelled,
              // is_active: false,
              cancelled_at: new Date(),
              is_auto_cancelled: true,
              cancelled_reason: errorMsg.FAILED_TO_TURN_UP_AFTER_BOOKING,
            },
          }
        );

        // If update is successful
        if (auto_cancel.modifiedCount > 0) {
          // Fetch user details using booking.amenity_id
          const getDetails = await model.amenityBookingModel
            .findOne({ _id: booking._id })
            .populate("amenity_id") // Contains amenity details
            .populate("community_user_id"); // Contains user details

          if (!getDetails || !getDetails.community_user_id) {
            console.log("User details not found for notification");
            return;
          }

          // Notification content
          const notify = {
            fb_token: getDetails.community_user_id.fb_token,
            title: "Amenity Booking Cancelled",
            body: `Hi ${getDetails.community_user_id.resident_name}, your booking for "${getDetails.amenity_id.amenity_name}" has been cancelled as you did not turn up.`,
          };

          // Send notification using dynamic service account
          await sendMessage(notify, service_account.CONNECT);

          console.log("📢 Notification sent to user");
        }

        // 3️⃣ Free the slot(s) back in amenityAvailabilityModel
        await model.amenityAvailabilityModel.updateOne(
          {
            community_id: new ObjectId(booking.community_id),
            amenity_id: new ObjectId(booking.amenity_id),
            date: {
              $gte: now.clone().startOf("day").toDate(),
              $lt: now.clone().endOf("day").toDate(),
            },
          },
          {
            $set: {
              "slot_timing.$[elem].available": true,
              "slot_timing.$[elem].hold_status": false,
              "slot_timing.$[elem].booked_by": null,
            },
          },
          {
            arrayFilters: [{ "elem.slot_time": { $in: booking.slot_time } }],
          }
        );
      }
    }
  } catch (err) {
    console.error("🚨 Auto-cancel job error:", err.message);
  }
});

// cancel slots which expired without booking

// Run every 2 minutes
cron.schedule("*/2 * * * * *", async () => {
  try {
    console.log("🕒 Running slot availability update job...");

    const now = moment().tz("Asia/Kuala_Lumpur");

    // Get today's amenity availability documents
    const todayAvailabilities = await model.amenityAvailabilityModel.find({
      date: {
        $gte: moment().startOf("day").toDate(),
        $lt: moment().endOf("day").toDate(),
      },
    });

    for (const availability of todayAvailabilities) {
      for (const slot of availability.slot_timing) {
        if (!slot.available) continue; // skip already unavailable slots

        // Convert "HH:mm" (slot_time) to a full moment time on today's date

        const slotMoment = moment(availability.date)
          .tz("Asia/Kuala_Lumpur")
          .set({
            hour: Number(slot.slot_time.split(":")[0]),
            minute: Number(slot.slot_time.split(":")[1]),
            second: 0,
          });

        const diffMinutes = now.diff(slotMoment, "minutes");

        // ✅ Only mark unavailable if slot time was more than 30 minutes ago
        if (diffMinutes > 30) {
          // Check if slot has an active booking
          const activeBooking = await model.amenityBookingModel.findOne({
            amenity_id: availability.amenity_id,
            community_id: availability.community_id,
            booking_date: {
              $gte: moment(availability.date).startOf("day").toDate(),
              $lt: moment(availability.date).endOf("day").toDate(),
            },
            slot_timing: slot._id.toString(),
            booking_status: "booked",
            is_active: true,
          });

          if (!activeBooking) {
            await model.amenityAvailabilityModel.updateOne(
              {
                _id: availability._id,
                "slot_timing._id": slot._id,
              },
              {
                $set: {
                  "slot_timing.$.available": false,
                  "slot_timing.$.hold_status": false,
                },
              }
            );

            console.log(
              `🚫 Slot ${slot.slot_time} marked unavailable — passed by ${diffMinutes} mins, no active booking`
            );
          }
        }
      }
    }

    console.log("✅ Slot availability update completed.");
  } catch (err) {
    console.error("🚨 Error in slot availability cron:", err.message);
  }
});

// 🕒 Schedule cron job to Generate Pay slip — runs every minute
cron.schedule("*/1 * * * *", () => {
  console.log("⏰ Cron triggered — Generating Payslip...");
  generatePayslip({ _id: "6926c4eda19406d3d9529199" });
});

// update due days in invoice

cron.schedule("0 0 * * *", async () => {
  try {
    console.log("⏰ Cron triggered — Updating due days...");

    // Fetch all invoices where status is Not Paid
    const invoiceBills = await model.invoiceModel
      .find({ status: "Not Paid" })
      .populate("user_id"); // populate user to get fb_token, resident_name

    if (!invoiceBills.length) {
      console.log("ℹ️ No unpaid invoices found.");
      return;
    }

    await Promise.all(
      invoiceBills.map(async (invoice) => {
        if (!invoice.due_date || isNaN(new Date(invoice.due_date))) {
          console.warn(`⚠️ Invalid due_date for invoice: ${invoice._id}`);
          return;
        }

        const current = new Date();
        const dueDate = new Date(invoice.due_date);

        const currentMidnight = new Date(
          current.getFullYear(),
          current.getMonth(),
          current.getDate()
        );

        const dueMidnight = new Date(
          dueDate.getFullYear(),
          dueDate.getMonth(),
          dueDate.getDate()
        );

        const diffDays = Math.floor(
          (currentMidnight - dueMidnight) / (1000 * 60 * 60 * 24)
        );

        const due_days = diffDays > 0 ? diffDays : 0;

        const interest =
          due_days > 0
            ? calculateDailyInterest(invoice.total_amount, 10, due_days)
            : 0;

        // Fetch old invoice to detect change (if notification required)
        const previous = invoice.due_days || 0;

        // Update invoice
        await model.invoiceModel.updateOne(
          { _id: invoice._id },
          { $set: { due_days, interest_rate: interest } }
        );

        console.log(`✅ ${invoice._id} → due_days: ${due_days}`);

        // ============================
        //  SEND NOTIFICATION (only when overdue starts or increases)
        // ============================

        if (due_days > 0 && due_days !== previous) {
          const user = invoice.user_id;
          if (user && user.fb_token) {
            const notify = {
              fb_token: user.fb_token,
              title: "📢 Invoice Overdue Alert",
              body: `Hi ${user.resident_name}, your invoice is overdue by ${due_days} day(s). Please make the payment at the earliest.`,
            };
            await sendMessage(notify, service_account.CONNECT);

            console.log(`📨 Notification sent to ${user.resident_name}`);
          }
        }
      })
    );

    console.log(`🎯 Updated due days for ${invoiceBills.length} invoices.`);
  } catch (err) {
    console.error("❌ Error updating due days:", err);
  }
});

// attendance auto checkout cron job Schedule cron at 8:00 PM KL time
cron.schedule("0 0 20 * * *", async () => {
  try {
    console.log("⏰ Auto checkout cron running...");

    // 1️⃣ Get start and end of today in KL time
    const todayStart = moment().tz("Asia/Kuala_Lumpur").startOf("day").toDate();
    const todayEnd = moment().tz("Asia/Kuala_Lumpur").endOf("day").toDate();

    console.log(todayStart, "📅 Start of day (KL)");
    console.log(todayEnd, "📅 End of day (KL)");

    // 2️⃣ Get security user type ID
    const securityType = await model.userTypeModel.findOne({
      user_type: /security/i,
    });
    const securityTypeId = securityType ? securityType._id : null;

    // 3️⃣ Get last attendance record for each user today (excluding security)
    const lastAttendances = await model.attendanceModel.aggregate([
      {
        $match: {
          date: { $gte: todayStart, $lte: todayEnd },
          is_active: true,
          ...(securityTypeId && { user_type: { $ne: securityTypeId } }),
        },
      },
      { $sort: { date: -1 } }, // latest record first
      {
        $group: {
          _id: "$user_id",
          lastRecord: { $first: "$$ROOT" }, // take last record per user
        },
      },
    ]);

    console.log(`Found ${lastAttendances.length} users with attendance today.`);

    // 4️⃣ Auto checkout if last record is not checkout
    for (const { lastRecord } of lastAttendances) {
      if (lastRecord.status !== "check-Out") {
        await model.attendanceModel.create({
          community_id: lastRecord.community_id,
          user_id: lastRecord.user_id,
          user_type: lastRecord.user_type,
          date: moment().tz("Asia/Kuala_Lumpur").toDate(),
          lat: lastRecord.lat || 0,
          lng: lastRecord.lng || 0,
          status: "check-Out",
          shift: lastRecord.shift,
          is_active: true,
          auto_checkout: true,
        });

        console.log(`✅ Auto checked out user: ${lastRecord.user_id}`);
      }
    }

    console.log(
      "🎉 Auto checkout cron completed successfully at 8 PM KL time."
    );
  } catch (error) {
    console.error("❌ Error in auto checkout cron:", error.message);
  }
});

// genarete payslip data -- every 1st month

cron.schedule("* * 1 * *", async () => {
  try {
    // Adjust the URL to your actual backend
    const API_URL = `${process.env.BASE_URL}/api/hr/createpayslip`;
    console.log("Notification API URL:", API_URL);
    // Run every minute (change to every 10 sec if needed)
    console.log("🚀 Triggering /api/notify...");
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const res = await axios.post(API_URL, {
      payroll_month: `${month}/${year}`,
      community_id: "68cd9480f3a0c6b017d0c898",
    });
    console.log("✅ Response:", res.data);
  } catch (err) {
    console.error("❌ Failed to trigger payslip API:", err.message);
  }
});

// ⏰ Send reminder 10 minutes before amenity start time
cron.schedule("*/2 * * * * *", async () => {
  try {
    console.log("⏰ Running Amenity Reminder Job...");

    const now = moment.tz("Asia/Kuala_Lumpur");
    const currentTimeOnly = moment(now.format("HH:mm"), "HH:mm");

    // 1️⃣ Get all today's active bookings where user has NOT appeared yet
    const todaysBookings = await model.amenityBookingModel.find({
      booking_status: bookingStatus.booked,
      is_appeared: false,
      booking_date: {
        $gte: now.clone().startOf("day").toDate(),
        $lte: now.clone().endOf("day").toDate(),
      },
      is_active: true,
      is_reminder_sent: { $ne: true }, // IMPORTANT: avoid duplicates
    });

    if (!todaysBookings.length) return;

    for (const booking of todaysBookings) {
      const firstSlot = booking.slot_time[0]; // "16:00"

      // Convert "16:00" into moment time-only object
      const slotStart = moment(firstSlot, "HH:mm");

      // Calculate 10-minute-before reminder time
      const reminderTime = slotStart.clone().subtract(10, "minutes");

      console.log(
        "Slot:",
        firstSlot,
        "Reminder:",
        reminderTime.format("HH:mm")
      );

      // 🧠 Send reminder EXACTLY at the correct minute
      if (currentTimeOnly.isSame(reminderTime, "minute")) {
        console.log(`📌 Sending reminder for booking ${booking._id}`);

        // Fetch full details
        const getDetails = await model.amenityBookingModel
          .findOne({ _id: booking._id })
          .populate("amenity_id")
          .populate("community_user_id");

        if (!getDetails?.community_user_id) {
          console.log("❌ Cannot send reminder — user not found");
          continue;
        }

        const notify = {
          fb_token: getDetails.community_user_id.fb_token,
          title: "📢 Amenity Booking Reminder",
          body: `Hi ${getDetails.community_user_id.resident_name}, your booking for "${getDetails.amenity_id.amenity_name}" starts in 10 minutes.`,
        };

        await sendMessage(notify, service_account.CONNECT);

        console.log("📢 Reminder sent to user");

        // 🔒 Mark reminder as sent (avoid duplicate notifications)
        await model.amenityBookingModel.updateOne(
          { _id: booking._id },
          { $set: { is_reminder_sent: true } }
        );
      }
    }
  } catch (err) {
    console.error("🚨 Reminder job error:", err.message);
  }
});

// update residents as defaulter if invoice due days >60
cron.schedule("30 0 * * *", async () => {
  // 12:30 AM daily
  try {
    console.log("⏰ Cron triggered — Updating defaulter status...");

    const result = await model.invoiceModel.aggregate([
      {
        $addFields: {
          duedays: {
            $toInt: "$due_days",
          },
        },
      },
      {
        $match: {
          duedays: {
            $gt: 59,
          },
        },
      },
      {
        $project: {
          user_id: 1,
        },
      },
    ]);

    const userIds = result.map((inv) => inv.user_id);

    if (!userIds.length) {
      console.log("ℹ️ No defaulters found");
      return;
    }

    const updateResult = await model.userMangemnetModel.updateMany(
      { _id: { $in: userIds } },
      { $set: { is_defaulter: true } }
    );

    console.log(
      `✅ Marked ${updateResult.modifiedCount} residents as defaulters based on due days.`
    );
  } catch (err) {
    console.error("❌ Error updating defaulter status:", err);
  }
});

module.exports = {
  runCron,
  triggerNotificationCron,
  monitorEmailInbox,
  triggerAttendanceSyncCron,
};
