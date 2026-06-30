const model = require("../../model/index");
const mongoose = require("mongoose");

const listChecklist = async (query, loggedUser) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    checklist_code,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  console.log("Logged User in Service:", loggedUser);
  let role;
  if (mongoose.isValidObjectId(loggedUser.user_type)) {
    console.log("Valid user_type ObjectId");
    role = await model.userTypeModel.findOne({
      _id: new mongoose.Types.ObjectId(loggedUser.user_type),
    });
  } else {
    console.log("Invalid user_type ObjectId");
    role = null;
  }

  console.log("Role Details:", role);
  let is_residential_use = false;

  if (
    (role && role?.user_type === "TENANT") ||
    role?.user_type === "RESIDENT"
  ) {
    is_residential_use = true;
  }

  const recordList = await model.checklistModel.aggregate([
    {
      $match:
        community_id && checklist_code
          ? {
              community_id: new mongoose.Types.ObjectId(community_id),
              checklist_code: checklist_code,
              is_active: true,
            }
          : {
              community_id: new mongoose.Types.ObjectId(community_id),
              is_active: true,
            },
    },
    {
      $match: is_residential_use
        ? {
            is_residential_use: true,
            is_office_use: false,
            is_commercial_use: false,
            is_active: true,
          }
        : {
            is_active: true,
          },
    },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $sort: { order: 1 },
    },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        __v: 0,
      },
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 100 }],
      },
    },
  ]);

  if (
    recordList[0]?.pagination?.length > 0 &&
    recordList[0]?.data?.[0]?.checklist_code === "MOVE-IN-OUT"
  ) {
    const getUserData = await model.userMangemnetModel.findOne({
      _id: new mongoose.Types.ObjectId(loggedUser.userId),
    });

    recordList[0].data = recordList[0].data.map((item, index) => {
      // Clone item safely
      const updatedItem = { ...item };

      // Update only index 0
      if (index === 0) {
        updatedItem.field_value = getUserData?.resident_name || "";
        updatedItem.is_editable = false;
      } else if (index === 1) {
        updatedItem.field_value =
          getUserData?.additional_info?.property_no || "";
        updatedItem.is_editable = false;
      } else if (index === 2) {
        // Index 2 → Occupant Type
        updatedItem.field_value =
          (getUserData?.owner_details?.length > 0 ? "TENANT" : "RESIDENT") ||
          "";
        updatedItem.is_editable = false;
      } else if (index === 3) {
        // Index 3 → Contact Number
        updatedItem.field_value =
          `+60${getUserData?.resident_contact_no}` || "";
        updatedItem.is_editable = false;
      } else if (index === 4) {
        // Index 4 → Email
        updatedItem.field_value = getUserData?.email || "";
        updatedItem.is_editable = false;
      }

      return updatedItem;
    });
  } else if (
    recordList[0]?.pagination?.length > 0 &&
    recordList[0]?.data?.[0]?.checklist_code === "RENV-LETR"
  ) {
    const getUserData = await model.userMangemnetModel.findOne({
      _id: new mongoose.Types.ObjectId(loggedUser.userId),
    });

    recordList[0].data = recordList[0].data.map((item, index) => {
      // Clone item safely
      const updatedItem = { ...item };

      // Update only index 0
      if (index === 0) {
        updatedItem.field_value = getUserData?.resident_name || "";
        updatedItem.is_editable = false;
      } else if (index === 1) {
        updatedItem.field_value =
          getUserData?.additional_info?.property_no || "";
        updatedItem.is_editable = false;
      } else if (index === 2) {
        // Index 3 → Contact Number
        updatedItem.field_value =
          `+60${getUserData?.resident_contact_no}` || "";
        updatedItem.is_editable = false;
      } else if (index === 5) {
        // Index 4 → Email
        updatedItem.field_value = getUserData?.email || "";
        updatedItem.is_editable = false;
      }

      return updatedItem;
    });
  } else if (
    recordList[0]?.pagination?.length > 0 &&
    recordList[0]?.data?.[0]?.checklist_code === "FUNC-FAC-BK"
  ) {
    const getUserData = await model.userMangemnetModel.findOne({
      _id: new mongoose.Types.ObjectId(loggedUser.userId),
    });

    recordList[0].data = recordList[0].data.map((item, index) => {
      // Clone item safely
      const updatedItem = { ...item };

      // Update only index 0
      if (index === 0) {
        updatedItem.field_value = getUserData?.resident_name || "";
        updatedItem.is_editable = false;
      } else if (index === 1) {
        updatedItem.field_value =
          getUserData?.additional_info?.property_no || "";
        updatedItem.is_editable = false;
      } else if (index === 2) {
        // Index 2 → Occupant Type
        updatedItem.field_value =
          (getUserData?.owner_details?.length > 0 ? "TENANT" : "OWNER") || "";
        updatedItem.is_editable = false;
      } else if (index === 3) {
        // Index 3 → Contact Number
        updatedItem.field_value =
          `+60${getUserData?.resident_contact_no}` || "";
        updatedItem.is_editable = false;
      }

      return updatedItem;
    });
  }
  return recordList;
};
module.exports = { listChecklist };
