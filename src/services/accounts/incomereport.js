const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const incomeReport = async (payload) => {
  const fromDate = moment(payload?.fromDate);
  const endOfDate = moment(payload?.endOfDate);
  const startOfTheYear = moment().startOf("year").format("YYYY-MM-DD");
  const endOfTheYear = moment().endOf("year").format("YYYY-MM-DD");

  const incomeReport = await model.invoiceModel.aggregate([
    {
      $match:
        fromDate && endOfDate
          ? {
              createdAt: {
                $gte: new Date(fromDate.startOf("days")),
                $lte: new Date(endOfDate.endOf("days")),
              },
            }
          : {
              createdAt: {
                $gte: new Date(startOfTheYear),
                $lte: new Date(endOfTheYear),
              },
            },
    },
  ]);

  return incomeReport;
};

module.exports = { incomeReport };
