const model = require("../../model/index");

const createPaymentVoucher = async (payload) => {
  const now = new Date();

  const year = now.getFullYear().toString().slice(-2); // YY
  const month = String(now.getMonth() + 1).padStart(2, "0"); // MM

  const prefix = `PV${year}${month}`; // Example: PV2501

  // STEP 1: Find last voucher for this month
  const lastVoucher = await model.payment_voucherModel
    .findOne({ voucher_id: { $regex: `^${prefix}` } })
    .sort({ createdAt: -1 });

  let seq = 1; // default sequence

  if (lastVoucher) {
    // Extract last 4 digits and increment
    const lastSeq = parseInt(lastVoucher.voucher_id.slice(-4));
    seq = lastSeq + 1;
  }

  // STEP 2: Pad the sequence
  const paddedSeq = String(seq).padStart(4, "0");

  // STEP 3: Final voucher number
  const voucherNumber = `${prefix}${paddedSeq}`; // PV25010001

  // Save
  payload.voucher_no = voucherNumber;

  const data = await model.payment_voucherModel.create({ ...payload });

  return data;
};

module.exports = { createPaymentVoucher };
