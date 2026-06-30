const model = require("../../model/index");

const createCD = async (payload) => {
  // Find the last entry for this type (CREDIT or DEBIT)
  const getLastData = await model.debit_credit_entryModel
    .findOne({ type: payload.type })
    .sort({ createdAt: -1 })
    .lean();

  // Determine prefix
  const prefix = payload.type === "CREDIT" ? "CR" : "DB";

  let inc = 1; // Default if no previous record found

  if (getLastData && getLastData.credit_note_no) {
    // Extract numeric part from previous note (e.g., DB0007 → 7)
    const lastNumber = parseInt(
      getLastData.credit_note_no.replace(/\D/g, ""),
      10
    );
    if (!isNaN(lastNumber)) inc = lastNumber + 1;
  }

  // Add leading zeros (4 digits)
  const formattedNo = String(inc).padStart(4, "0");

  // Combine prefix + formatted number
  payload.credit_note_no = `${prefix}${formattedNo}`;

  // Create new record
  const data = await model.debit_credit_entryModel.create({ ...payload });

  return data;
};

module.exports = { createCD };
