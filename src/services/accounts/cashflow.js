const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const cashFlow = async (payload) => {
  const fromDate = moment(payload?.fromDate);
  const endOfDate = moment(payload?.endOfDate);
  const startOfTheYear = moment().startOf("year").format("YYYY-MM-DD");
  const endOfTheYear = moment().endOf("year").format("YYYY-MM-DD");

  const totalPayments = await model.invoiceModel.aggregate([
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
    { $match: { status: "Paid" } },
    {
      $group: {
        _id: null,
        total_amount: { $sum: "$total_amount" },
      },
    },
  ]);
  const totalReceipts = await model.invoiceModel.aggregate([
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
    { $match: { status: "Not Paid" } },
    {
      $group: {
        _id: null,
        total_amount: { $sum: "$total_amount" },
      },
    },
  ]);

  const totalExpence = await model.expenceManagementModel.aggregate([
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
    { $match: { status: "Paid" } },
    {
      $group: {
        _id: null,
        total_amount: { $sum: "$totalCost" },
      },
    },
  ]);

  const receiptAmount = totalReceipts[0]?.total_amount
    ? totalReceipts[0].total_amount
    : 0;
  const paidAmountFromReceipt = totalPayments[0]?.total_amount
    ? totalPayments[0].total_amount
    : 0;

  const expenceAmount = totalExpence[0]?.total_amount
    ? totalExpence[0].total_amount
    : 0;

  const totalSurplusAmount = paidAmountFromReceipt - expenceAmount;

  return {
    receiptAmount,
    expenceAmount,
    paidAmountFromReceipt,
    totalSurplusAmount,
  };
};

module.exports = { cashFlow };
