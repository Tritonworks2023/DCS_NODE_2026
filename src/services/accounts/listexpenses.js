const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const expenseList = async (payload) => {
  // const assetserviceExpence = await model.assetServiceModel.aggregate([
  //   {
  //     $group: {
  //       _id: null,
  //       totalCost: { $sum: "$cost" },
  //     },
  //   },
  // ]);
  const expenceManagement = await model.expenceManagementModel.aggregate([
    {
      $group: {
        _id: null,
        totalCost: { $sum: "$totalCost" },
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
  const expenceAmount = expenceManagement[0]?.totalCost
    ? expenceManagement[0].totalCost
    : 0;
  return expenceAmount;
};

module.exports = { expenseList };
