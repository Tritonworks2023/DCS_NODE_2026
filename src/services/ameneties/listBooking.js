const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const listBooking = async (query, loggedUser) => {
  console.log('loggedUser', loggedUser)
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    community_user_id,
    date,
    booking_status,
    amenity_id, // added
  } = query;

  console.log("query >>>>>>>>>>>>>>>>>>>>>>>>>", query);

  const sort = { [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = new RegExp(["^.*", searchKey || "", ".*$"].join(""), "i");

  const matchConditions = {
    is_active: true,
  };

  if (loggedUser?.role !== "SUPER ADMIN") {
    matchConditions.community_id = new ObjectId(community_id);
    if (community_user_id) {
      matchConditions.community_user_id = new ObjectId(community_user_id);
    }
  }

  if (booking_status) {
    matchConditions.booking_status = booking_status;
  }

  if (date) {
    matchConditions.booking_date = {
      $gte: new Date(moment(date).startOf("day").toISOString()),
      $lt: new Date(moment(date).endOf("day").toISOString()),
    };
  } else {
    // matchConditions.booking_date = {
    //   $gte: new Date(moment().startOf("day").toISOString()),
    //   $lt: new Date(moment().endOf("day").toISOString()),
    // };
  }

  if (amenity_id) {
    matchConditions.amenity_id = new ObjectId(amenity_id);
  }

  if (searchKey) {
    matchConditions.$or = [
      { booking_status: { $regex: searchRegex } },
      // Add more fields as needed
    ];
  }

  console.log("matchConditions >>>>>>>", matchConditions);

  const recordList = await model.amenityBookingModel.aggregate([
    { $match: matchConditions },

    {
      $lookup: {
        from: "community_managements",
        localField: "community_id",
        foreignField: "_id",
        as: "community",
      },
    },
    { $unwind: { path: "$community", preserveNullAndEmptyArrays: true } },

    {
      $lookup: {
        from: "amenities",
        localField: "amenity_id",
        foreignField: "_id",
        as: "amenity",
      },
    },
    { $unwind: { path: "$amenity", preserveNullAndEmptyArrays: true } },

    {
      $lookup: {
        from: "users",
        localField: "community_user_id",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },

    {
      $addFields: {
        community_name: "$community.communinity_name",
        amenity_name: "$amenity.amenity_name",
        amenity_image: "$amenity.icon",
        community_user_name: "$user.resident_name",
      },
    },

    { $sort: sort },

    {
      $project: {
        community: 0,
        amenity: 0,
        user: 0,
      },
    },

    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);

  console.log("recordList", recordList);
  return recordList;
};

module.exports = { listBooking };
