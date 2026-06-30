const model = require("../../model/index");
const { qrcodeGenerator } = require("../../utils/qrcode");

const createVendor = async (payload) => {
  const data = await model.vendorManagementModel.create({ ...payload });
  const qrCode = await qrcodeGenerator(JSON.stringify({ _id: data._id }));

  await model.vendorManagementModel.findOneAndUpdate(
    { _id: data._id },
    { $set: { vendor_qr: qrCode } }
  );
  return data;
};
module.exports = { createVendor };
