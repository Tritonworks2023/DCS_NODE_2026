const model = require("../../model/index");

const createShopRentalInv = async (payload) => {
  // Find the last entry for this type (CREDIT or DEBIT)
  const getLastData = await model.shop_rental_entryModel
    .findOne({})
    .sort({ createdAt: -1 })
    .lean();

  // Determine prefix
  const prefix = "SR";

  let inc = 1; // Default if no previous record found

  if (getLastData && getLastData.invoice_no) {
    // Extract numeric part from previous note (e.g., DB0007 → 7)
    const lastNumber = parseInt(getLastData.invoice_no.replace(/\D/g, ""), 10);
    if (!isNaN(lastNumber)) inc = lastNumber + 1;
  }

  // Add leading zeros (4 digits)
  const formattedNo = String(inc).padStart(4, "0");

  // Combine prefix + formatted number
  payload.invoice_no = `${prefix}${formattedNo}`;

  // Create new record
  const data = await model.shop_rental_entryModel.create({ ...payload });

  return data;
};

module.exports = { createShopRentalInv };
