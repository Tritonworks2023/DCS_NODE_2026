const model = require("../../model/index");
const { qrcodeGenerator1 } = require("../../utils");

const createAsset = async (payload) => {
  const qr = await qrcodeGenerator1(
    JSON.stringify({
      asset_tag: payload.asset_tag,
      asset_name: payload.asset_name,
    })
  );
  payload.qrcode = qr;
  const data = await model.assetManagementModel.create({ ...payload });
  return data;
};
module.exports = { createAsset };
