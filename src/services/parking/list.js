const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

// const listParking = async (query) => {
//   const {
//     searchKey,
//     skip,
//     limit,
//     sortkey,
//     sortOrder,
//     community_id,
//     available_slot,
//   } = query;

//   const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//   const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

//   const recordList = await model.parkingModel.aggregate([
//     {
//       $match: community_id
//         ? {
//             community_id: new ObjectId(community_id),
//             is_active: true,
//           }
//         : { is_active: true },
//     },
//     {
//       $lookup: {
//         from: "terminologies",
//         localField: "terminology",
//         foreignField: "_id",
//         as: "terminology_name",
//       },
//     },
//     {
//       $match: searchKey
//         ? {
//             $or: [{}],
//           }
//         : {},
//     },
//     {
//       $sort: sort,
//     },
//     {
//       $project: {
//         is_active: 0,
//         updatedAt: 0,
//         createdAt: 0,
//         __v: 0,
//       },
//     },
//     {
//       $facet: {
//         pagination: [{ $count: "totalCount" }],
//         data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//       },
//     },
//   ]);
//   return recordList;
// };

const listParking = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = {
    [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey || "", ".*$"].join(""), "i");

  const recordList = await model.parkingModel.aggregate([
    {
      $match: {
        ...(community_id && { community_id: new ObjectId(community_id) }),
        is_active: true,
      },
    },
    {
      $addFields: {
      
        parking: {
          $filter: {
            input: "$parking",
            as: "p",
            cond: { $eq: ["$$p.is_active", true] },
          },
        },
        terminologyObjectId: {
          $cond: [
            { $eq: [{ $type: "$terminology" }, "string"] },
            { $toObjectId: "$terminology" },
            "$terminology",
          ],
        },
      },
    },
    {
      $lookup: {
        from: "terminologies", // must be the actual MongoDB collection name
        localField: "terminologyObjectId",
        foreignField: "_id",
        as: "terminologyData",
      },
    },
    {
      $unwind: {
        path: "$terminologyData",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        terminology_name: "$terminologyData.terminology_name",
      },
    },
    {
      $lookup: {
        from: "flat_managements", // ✅ second lookup
        localField: "flat_id",
        foreignField: "_id",
        as: "flatData",
      },
    },
    {
      $unwind: {
        path: "$flatData",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        flat_no: "$flatData.flat_no",
        terminology_no: "$flatData.terminology_no",
      },
    },
    {
      $match: searchKey
        ? {
            $or: [
              { tower: searchRegex },
              { floor: searchRegex },
              { terminology_name: searchRegex },
              { "parking.parking_slot": searchRegex },
            ],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        __v: 0,
        terminologyData: 0,
        terminologyObjectId: 0,
        flatData: 0,
      }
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

module.exports = { listParking };
