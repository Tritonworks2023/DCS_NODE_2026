const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const dashBoardList = async (community_id, fromDate, toDate) => {
  // total income amount paid

  const incomePaid = await model.billModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
            },
    },
    {
      $match: {
        status: "Paid",
        type: "INCOME",
      },
    },
    {
      $group: {
        _id: "_id",
        total: {
          $sum: "$payment_amount",
        },
      },
    },
  ]);

  // balance income from bills

  const incomeNotPaid = await model.billModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
            },
    },
    {
      $match: {
        status: "Not Paid",
        type: "INCOME",
      },
    },
    {
      $group: {
        _id: "_id",
        total: {
          $sum: "$payment_amount",
        },
      },
    },
  ]);

  // total expense paid amount

  const expemsePaid = await model.billModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
            },
    },
    {
      $match: {
        status: "Paid",
        type: "EXPENSE",
      },
    },
    {
      $group: {
        _id: "_id",
        total: {
          $sum: "$payment_amount",
        },
      },
    },
  ]);

  // total expense not paid

  const expemseNotPaid = await model.billModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
            },
    },
    {
      $match: {
        status: "Not Paid",
        type: "EXPENSE",
      },
    },
    {
      $group: {
        _id: "_id",
        total: {
          $sum: "$payment_amount",
        },
      },
    },
  ]);

  // const totalPurchase = await model.purchaseModel.aggregate([
  //   {
  //     $group: {
  //       _id: null,
  //       totalCost: { $sum: "$totalCost" },
  //     },
  //   },
  // ]);
  const totalIncomeFromInvoice = await model.invoiceModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              createdAt: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
            },
    },
    {
      $group: {
        _id: "$status",
        totalCost: { $sum: "$total_amount" },
      },
    },
  ]);

  return {
    // income and expense from bill model
    IncomePaid: incomePaid[0]?.total ? incomePaid[0].total : 0,
    IncomeNotPaid: incomeNotPaid[0]?.total ? incomeNotPaid[0].total : 0,
    ExensePaid: expemsePaid[0]?.total ? expemsePaid[0].total : 0,
    ExenseNotPaid: expemseNotPaid[0]?.total ? expemseNotPaid[0].total : 0,

    // income and expense from invoice model
    PaidUsingInvoice: totalIncomeFromInvoice[0]?.totalCost
      ? totalIncomeFromInvoice[0].totalCost
      : 0,
    notPaidUsingInvoice: totalIncomeFromInvoice[1]?.totalCost
      ? totalIncomeFromInvoice[1].totalCost
      : 0,
  };
};

module.exports = { dashBoardList };
