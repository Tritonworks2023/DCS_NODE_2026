const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listUser = async (query) => {
  try {
    const {
      searchKey,
      skip,
      limit,
      sortkey = "createdAt",
      sortOrder,
      communityId,
      community_id,
      flat_id,
      terminology_name,
      floor_no,
      wing,
    } = query;

    // ✅ Normalize community ID (accept either communityId or community_id)
    const communityIdFinal = communityId || community_id || null;

    // ✅ Validate community ID (if you want to enforce that it's required)
    // if (!communityIdFinal) {
    //   throw new Error("community_id or communityId is required");
    // }

    const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

    const searchRegex = searchKey
      ? new RegExp(["^.*", searchKey, ".*$"].join(""), "i")
      : null;

    let matchStage = communityIdFinal
      ? { community_id: new ObjectId(communityIdFinal), is_active: true }
      : { is_active: true };

    if (flat_id) {
      matchStage.flat_id = new ObjectId(flat_id);
    }

    const searchMatch = searchKey
      ? {
          $or: [
            { resident_name: searchRegex },
            { resident_contact_no: searchRegex },
            { flat_no: searchRegex },
            { "additional_info.vehicle_no": searchRegex },
            { "owner_details.owner_name": searchRegex },
          ],
        }
      : {};

    const recordList = await model.userMangemnetModel.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "flat_managements",
          localField: "flat_id",
          foreignField: "_id",
          as: "flatInfo",
        },
      },
      {
        $lookup: {
          from: "user_types",
          localField: "user_type",
          foreignField: "_id",
          as: "userTypeInfo",
        },
      },
      { $unwind: { path: "$flatInfo", preserveNullAndEmptyArrays: true } },
      { $unwind: { path: "$userTypeInfo", preserveNullAndEmptyArrays: true } },
      {
        $addFields: {
          terminology_name: "$flatInfo.terminology_no",
          sub_terminology_no: "$flatInfo.sub_terminology_no",
          floor_no: "$flatInfo.floor_no",
          flat_no: "$flatInfo.flat_no",
          user_type_name: "$userTypeInfo.user_type",
          parts: { $split: ["$additional_info.property_no", "-"] },
        },
      },
      {
        $addFields: {
          wing: { $substr: [{ $arrayElemAt: ["$parts", 2] }, 0, 1] },
        },
      },
      {
        $match: terminology_name ? { terminology_name: terminology_name } : {},
      },
      {
        $match: wing ? { sub_terminology_no: wing } : {},
      },
      { $match: floor_no ? { floor_no: floor_no } : {} },

      { $match: searchMatch },
      { $sort: sort },
      {
        $project: {
          flatInfo: 0,
          userTypeInfo: 0,
          is_active: 0,
          updatedAt: 0,
          createdAt: 0,
          "additional_info.addr3": 0,
          __v: 0,
        },
      },
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
        },
      },
    ]);

    return recordList;
  } catch (error) {
    console.error("Error in listUser:", error);
    throw error;
  }
};

module.exports = { listUser };
