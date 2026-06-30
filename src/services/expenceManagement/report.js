const model = require("../../model/index");
const { reportPdf } = require("../../utils/reportPdf");

const createExpencePDF = async (payload) => {
  const records = await model.expenceManagementModel.find({});
  const data = await reportPdf(payload, records);
  return data;
};
module.exports = { createExpencePDF };
