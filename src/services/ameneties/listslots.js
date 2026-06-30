const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment-timezone");

const listSlots = async (query, loggedUser) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    amenity_id,
    date,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
  if (loggedUser.role === "SUPER ADMIN") {
    queryPipeline = {
      $match: amenity_id && community_id
        ? {
            is_active: true,
            community_id: new ObjectId(community_id),
            amenity_id: new ObjectId(amenity_id),
            date: { $gte: new Date(moment().startOf("days")) },
          }
        : {
            community_id: new ObjectId(community_id),
            date: { $gte: new Date(moment().startOf("days")) },
          },
    };
  } else {
    queryPipeline = {
      $match: date
        ? {
            is_active: true,
            community_id: new ObjectId(community_id),
            amenity_id: new ObjectId(amenity_id),
            date: { $eq: new Date(date) },
          }
        : {
            is_active: true,
            community_id: new ObjectId(community_id),
            amenity_id: new ObjectId(amenity_id),
            date: { $gte: new Date(moment().startOf("days")) },
          },
    };
  }

  const recordList = await model.amenityAvailabilityModel.aggregate([
    queryPipeline,
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};

// const listSlots = async (query, loggedUser) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     community_id,
//     amenity_id,
//     date,
//   } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   // Get current date and time in Asia/Kolkata timezone
//   const today = moment().tz("Asia/Kolkata").startOf("day").toDate();
//   const nowTime = moment().tz("Asia/Kolkata").format("HH:mm");

//   // Base match conditions
//   let matchCondition = {
//     is_active: true,
//     community_id: new ObjectId(community_id),
//     amenity_id: new ObjectId(amenity_id),
//   };

//   if (date) {
//     const inputDate = moment(date).tz("Asia/Kolkata").startOf("day").toDate();
//     const isToday = moment(date)
//       .tz("Asia/Kolkata")
//       .isSame(moment().tz("Asia/Kolkata"), "day");

//     matchCondition.date = inputDate;

//     if (isToday) {
//       // filter later in pipeline using $addFields and $filter
//     }
//   } else {
//     matchCondition.date = { $gte: today };
//   }

//   const pipeline = [
//     { $match: matchCondition },

//     // Filter slot_timing to future slots
//     {
//       $addFields: {
//         slot_timing: {
//           $filter: {
//             input: "$slot_timing",
//             as: "slot",
//             cond: {
//               $or: [
//                 { $gt: ["$date", today] },
//                 {
//                   $and: [
//                     { $eq: ["$date", today] },
//                     { $gt: ["$$slot.slot_time", nowTime] },
//                   ],
//                 },
//               ],
//             },
//           },
//         },
//       },
//     },

//     // Optional search by slot_time
//     {
//       $match: searchKey
//         ? {
//             $or: [
//               { "slot_timing.slot_time": searchRegex },
//               // Add other searchable fields if needed
//             ],
//           }
//         : {},
//     },

//     // Sorting and Pagination
//     { $sort: sort },
//     {
//       $facet: {
//         pagination: [{ $count: "totalCount" }],
//         data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//       },
//     },
//   ];

//   // For SUPER ADMIN: override base match to fetch all
//   if (loggedUser.role === "SUPER ADMIN") {
//     pipeline.unshift({ $match: { is_active: true } });
//   }

//   const recordList = await model.amenityAvailabilityModel.aggregate(pipeline);
//   return recordList;
// };

module.exports = { listSlots };
