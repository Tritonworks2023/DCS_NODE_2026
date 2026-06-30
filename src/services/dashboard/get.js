const model = require("../../model/index");
const { ticketStatus, purchaseStatus } = require("../../utils");
const mongoose = require("mongoose");
const moment = require("moment");

const dashboardCount = async (community_id, fromDate1, toDate1) => {
  let fromDate, toDate;
  if (fromDate1 && toDate1) {
    console.log("fromDate1,toDate1", fromDate1, toDate1);
    fromDate = moment(fromDate1);
    toDate = moment(toDate1);
  }
  // ticket count

  const ticketsData = await model.ticketModel.aggregate([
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
              // createdAt: {
              //   $gte: new Date(moment().startOf("days")),
              //   $lte: new Date(moment().endOf("days")),
              // },
            },
    },
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
  ]);

  const obj = {
    close_count: 0,
    completed_count: 0,
    inprogress_count: 0,
    open_count: 0,
    pending_count: 0,
    waiting_count: 0,
  };

  // ticketsData.forEach((el) => {
  //   if (el._id === ticketStatus.Open) {
  //     obj.open_count = obj.open_count + 1;
  //   } else if (el._id === ticketStatus.closed) {
  //     obj.close_count = obj.close_count + 1;
  //   } else if (el._id === ticketStatus.completed) {
  //     obj.completed_count = obj.completed_count + 1;
  //   } else if (el._id === ticketStatus.inProgress) {
  //     obj.inprogress_count = obj.inprogress_count + 1;
  //   } else if (el._id === ticketStatus.pending) {
  //     obj.pending_count = obj.pending_count + 1;
  //   }
  // });
  ticketsData.forEach((el) => {
    if (el._id === ticketStatus.Open) {
      obj.open_count = el.count;
    } else if (el._id === ticketStatus.closed) {
      obj.close_count = el.count;
    } else if (el._id === ticketStatus.completed) {
      obj.completed_count = el.count;
    } else if (el._id === ticketStatus.inProgress) {
      obj.inprogress_count = el.count;
    } else if (el._id === ticketStatus.pending) {
      obj.pending_count = el.count;
    } else if (el._id === ticketStatus.waiting_on_customer) {
      obj.waiting_count = el.count;
    }
  });
  const ticketCount = obj;
  const flatCounts = await model.flatManagementModel
    .find({ community_id: new mongoose.Types.ObjectId(community_id) })
    .countDocuments();
  const occupiedFlatCount = await model.flatManagementModel
    .find({
      community_id: new mongoose.Types.ObjectId(community_id),
      is_occupied: true,
    })
    .countDocuments();
  const unOccupiedFlatCount = await model.flatManagementModel
    .find({
      community_id: new mongoose.Types.ObjectId(community_id),
      is_occupied: false,
    })
    .countDocuments();
  const activeUsers = await model.userMangemnetModel
    .find({
      community_id: new mongoose.Types.ObjectId(community_id),
      is_active: true,
    })
    .countDocuments();
  const inActiveUsers = await model.userMangemnetModel
    .find({
      community_id: new mongoose.Types.ObjectId(community_id),
      is_active: false,
    })
    .countDocuments();

  const currentDate = moment();
  const moveInTenants = await model.userMangemnetModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              date_of_moving_in: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
              is_active: true,
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              date_of_moving_in: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
              is_active: true,
            },
    },
    {
      $group: {
        _id: "$_id",
        count: {
          $sum: 1,
        },
      },
    },
  ]);
  const moveOutTenants = await model.userMangemnetModel.aggregate([
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              date_of_moving_out: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
              is_active: true,
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              date_of_moving_out: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().endOf("days")),
              },
              is_active: true,
            },
    },
    {
      $group: {
        _id: "$_id",
        count: {
          $sum: 1,
        },
      },
    },
  ]);
const totalMoveInTenants = await model.userMangemnetModel.countDocuments({
  community_id: new mongoose.Types.ObjectId(community_id),
  is_active: true,

  $and: [
    {
      $or: [
        { date_of_moving_in: null },
        { date_of_moving_in: { $lte: new Date(currentDate.endOf("day")) } }
      ]
    },
    {
      $or: [
        { date_of_moving_out: null },
        { date_of_moving_out: { $exists: false } }
      ]
    }
  ]
});

  const totalMoveOutTenants = await model.userMangemnetModel
    .find({
      community_id: new mongoose.Types.ObjectId(community_id),
      date_of_moving_out: { $lte: new Date(currentDate.endOf("days")) },
      is_active: true,
    })
    .countDocuments();
  const totalVisitorsEntered = await model.visitorManagementModel.aggregate([
    {
      $addFields: {
        visitorDate: {
          $toDate: "$visitor_entry_time",
        },
      },
    },
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_entered: true,
              is_active: true,
              is_exited: false,
              visitorDate: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_entered: true,
              is_active: true,
              is_exited: false,
              visitorDate: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().startOf("days")),
              },
            },
    },
    { $count: "total" },
  ]);
  const totalVisitorsExited = await model.visitorManagementModel.aggregate([
    {
      $addFields: {
        visitorDate: {
          $toDate: "$visitor_entry_time",
        },
      },
    },
    {
      $match:
        fromDate && toDate
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_entered: true,
              is_exited: true,
              is_active: true,
              visitorDate: {
                $gte: new Date(fromDate),
                $lte: new Date(toDate),
              },
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_entered: true,
              is_active: true,
              is_exited: true,
              visitorDate: {
                $gte: new Date(moment().startOf("days")),
                $lte: new Date(moment().startOf("days")),
              },
            },
    },
    { $count: "total" },
  ]);
  const purchaseData = await model.purchaseModel.aggregate([
    {
      $match: {
        community_id: new mongoose.Types.ObjectId(community_id),
        is_active: true,
      },
    },
    {
      $group: {
        _id: "$status",
        count: {
          $sum: 1,
        },
      },
    },
  ]);

  console.log("purchaseData", purchaseData);
  const purchaseObj = {
    pending: 0,
    approved: 0,
    rejected: 0,
  };
  // purchaseData.forEach((el) => {
  //   if (el.status === purchaseStatus.pending) {
  //     obj.pending = obj.pending + 1;
  //   } else if (el.status === purchaseStatus.approved) {
  //     obj.approved = obj.approved + 1;
  //   } else if (el.status === purchaseStatus.rejected) {
  //     obj.rejected = obj.rejected + 1;
  //   }
  // });

  purchaseData.forEach((el) => {
    if (el._id === purchaseStatus.pending) {
      purchaseObj.pending += el.count;
    } else if (el._id === purchaseStatus.approved) {
      purchaseObj.approved += el.count;
    } else if (el._id === purchaseStatus.rejected) {
      purchaseObj.rejected += el.count;
    }
  });
  const purchaseRequestCount = purchaseObj;

  // security count

  const securityData = await model.securityManagementModel
    .find({ is_active: true })
    .countDocuments();

  // committee members count

  const commiteeData = await model.commiteeMembersModel
    .find({ is_active: true })
    .countDocuments();

  return {
    activeUsers,
    inActiveUsers,
    unOccupiedFlatCount,
    occupiedFlatCount,
    flatCounts,
    ticketCount,
    totalMoveInTenants,
    totalMoveOutTenants,
    moveInTenants: moveInTenants[0]?.count ? moveInTenants[0].count : 0,
    moveOutTenants: moveOutTenants[0]?.count ? moveOutTenants[0].count : 0,

    purchaseRequestCount,
    totalVisitorsEntered: totalVisitorsEntered[0]?.total
      ? totalVisitorsEntered[0].total
      : 0,
    totalVisitorsExited: totalVisitorsExited[0]?.total
      ? totalVisitorsExited[0].total
      : 0,

    securityCount: securityData,

    committeCount: commiteeData,
  };
};
module.exports = { dashboardCount };
