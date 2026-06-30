const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const { temp, service_account } = require("../../utils");
const moment = require("moment");
const { sendMessage } = require("../../helper");

const createInvoice = async (payload) => {
  const getTemplate = await model.invoiceTemplateModel.findById(payload._id);
  if (!getTemplate) throw new Error("Invoice template not found");

  /* -------------------- HELPERS -------------------- */

  const round = (num) => Math.round(num * 100) / 100;

  const generateInvoiceNumber = () => {
    const datePart = moment().format("YYYYMMDD");
    const randomPart = Math.floor(100 + Math.random() * 900);
    return Number(`${datePart}${randomPart}`);
  };

  const calculateItems = async (user, itemsTemplate) => {
    let amount = 0;
    const items = [];

    for (const item of itemsTemplate) {
      let itemAmount = 0;
      const name = item.name || "default";

      if (
        item.charge_type === "Buildup Area" ||
        item.charge_type === "Build Up"
      ) {
        const buildUp = user.additional_info?.build_up || 0;
        itemAmount = buildUp * item.price;
      } else if (item.charge_type === "Unit Price") {
        const readingUnit = await model.waterMeterReadingModel.findOne({
          property_no: user.additional_info?.property_no,
        });
        itemAmount = (readingUnit?.consumed || 1) * item.price;
      } else {
        itemAmount = item.price;
      }

      itemAmount = round(itemAmount);
      amount += itemAmount;

      items.push({
        name,
        description: item.description || "",
        quantity: item.quantity || 1,
        price: itemAmount,   // item.price,  removed qty price and showed final price by sp on 20-01-2026
        total: itemAmount
      });
    }

    return { items, amount: round(amount) };
  };

  const applyAdvance = async (userId, totalAmount) => {
    const advance = await model.resident_advanceModel.findOne({
      user_id: userId,
      is_active: true,
    });

    if (!advance || advance.amount <= 0) {
      return {
        advance_used: 0,
        payable_amount: totalAmount,
        status: "Not Paid",
      };
    }

    const advanceUsed = Math.min(advance.amount, totalAmount);
    const remainingAdvance = round(advance.amount - advanceUsed);
    const payableAmount = round(totalAmount - advanceUsed);

    await model.resident_advanceModel.findOneAndUpdate(
      { user_id: userId, is_active: true },
      { $set: { amount: remainingAdvance } }
    );

    return {
      advance_used: advanceUsed,
      payable_amount: payableAmount,
      status: payableAmount === 0 ? "Paid" : "Not Paid",
    };
  };

  /* -------------------- CONDO BILLING -------------------- */

  if (getTemplate.bill_type === "Condo") {
    for (const userId of getTemplate.user_id) {
      const user = await model.userMangemnetModel.findById(userId);
      if (!user || !user.flat_id) continue;

      const flat = await model.flatManagementModel.findById(user.flat_id);

      const { items, amount } = await calculateItems(
        user,
        getTemplate.items
      );

      const advanceInfo = await applyAdvance(user._id, amount);

      const invoicePayload = {
        invoice_number: generateInvoiceNumber(),
        community_id: getTemplate.community_id,
        template_id: getTemplate._id,
        template_name: getTemplate.template_name,
        template_heading: getTemplate.template_heading,
        benificiary_account: getTemplate.benificiary_account,

        bill_to: {
          name: user.resident_name,
          line1: flat?.floor_no || "",
          line2: flat?.flat_no || "",
        },

        user_id: user._id,
        bill_type: getTemplate.bill_type,
        charge_date: getTemplate.charge_date,
        due_date: getTemplate.due_date,
        charge_period: getTemplate.issue_period || "",
        charge_days: getTemplate.charge_days || 0,
        due_days: getTemplate.due_days || 0,

        items,
        total_amount: amount,
        advance_used: advanceInfo.advance_used,
        payable_amount: advanceInfo.payable_amount,
        status: advanceInfo.status,
      };

      await model.invoiceModel.create(invoicePayload);

      await sendMessage(
        {
          fb_token: user.fb_token,
          title: "📢 New Invoice Available",
          body: `Hi ${user.resident_name}, your invoice is generated. Due on ${moment(
            getTemplate.due_date
          ).format("DD-MMM-YYYY")}`,
        },
        service_account.CONNECT
      );
    }
  }

  /* -------------------- RESIDENT BILLING -------------------- */

  if (getTemplate.bill_type === "Resident") {
    for (const userTypeId of getTemplate.user_type) {
      const users = await model.userMangemnetModel.find({
        user_type: new mongoose.Types.ObjectId(userTypeId),
        is_active: true,
        community_id: new mongoose.Types.ObjectId(getTemplate.community_id),
      });

      for (const user of users) {
        if (!user.flat_id) continue;

        const flat = await model.flatManagementModel.findById(user.flat_id);

        const { items, amount } = await calculateItems(
          user,
          getTemplate.items
        );

        const advanceInfo = await applyAdvance(user._id, amount);

        const invoicePayload = {
          invoice_number: generateInvoiceNumber(),
          community_id: getTemplate.community_id,
          template_id: getTemplate._id,
          template_name: getTemplate.template_name,
          template_heading: getTemplate.template_heading,
          benificiary_account: getTemplate.benificiary_account,

          bill_to: {
            name: user.resident_name,
            line1: flat?.floor_no || "",
            line2: flat?.flat_no || "",
          },

          user_id: user._id,
          bill_type: getTemplate.bill_type,
          charge_date: getTemplate.charge_date,
          due_date: getTemplate.due_date,
          charge_period: getTemplate.issue_period || "",
          charge_days: getTemplate.charge_days || 0,
          due_days: getTemplate.due_days || 0,

          items,
          total_amount: amount,
          advance_used: advanceInfo.advance_used,
          payable_amount: advanceInfo.payable_amount,
          status: advanceInfo.status,
        };

        await model.invoiceModel.create(invoicePayload);

        await sendMessage(
          {
            fb_token: user.fb_token,
            title: "📢 New Invoice Available",
            body: `Hi ${user.resident_name}, your invoice is generated. Due on ${moment(
              getTemplate.due_date
            ).format("DD-MMM-YYYY")}`,
          },
          service_account.CONNECT
        );
      }
    }
  }
};


module.exports = { createInvoice };
