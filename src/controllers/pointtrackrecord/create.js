const mongoose = require("mongoose");
const { qrcodeWithBottomText } = require("../../utils/qrcode"); // adjust the path if needed
const pointtrackrecordModel = require("../../model/pointtrackrecord.model");
const pointtrackModel = require("../../model/pointtrack.model");
const { employeeManagementModel } = require("../../model");
const moment = require("moment-timezone");

const createrecord = async (req, res, next) => {
  try {
    const userInput = req.body;

    const {
      marked_by,
      point_id,
      community_id,
      is_marked,
      images,
      slot,
      offline_date_time,
    } = userInput;

    const currentDate = new Date(); // Use server date
    console.log(
      currentDate,
      "=============== current date and time ==============",
    );
    // Convert UTC to local time if needed, or use directly
    const hours = currentDate.getUTCHours(); // or getHours() for local time
    console.log(hours, "============ hours ============");
    let shift = "";
    if (hours + 8 >= 7 && hours + 8 < 19) {
      shift = "DAY";
    } else {
      shift = "NIGHT";
    }
    console.log(shift, "============= fetch shift using time ===============");
    const data = await pointtrackrecordModel.create({
      marked_by,
      point_id,
      community_id,
      is_marked,
      marked_date: currentDate,
      images: images || "",
      shift: shift || "",
      slot: slot || "",
      offline_date_time: offline_date_time || null,
    });

    return res.json({
      Status: "Success",
      Message: "Points record created successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    req.log?.error?.({ error: err }, "Error while adding point");
    res.status(500).json({
      Status: "Failed",
      Message: "Internal server error",
      Code: 500,
    });
  }
};

// const getPointsRecord = async (req, res, next) => {
//   try {
//     const { date, community_id, point_id } = req.query;

//     // Step 1: Get active point map entries
//     const pointFilter = { isactive: true };
//     if (point_id) {
//       pointFilter._id = new mongoose.Types.ObjectId(point_id);
//     }

//     const activePoints = await pointtrackModel.find(
//       pointFilter,
//       { _id: 1, point_name: 1, community_id: 1 }
//     );

//     if (activePoints.length === 0) {
//       return res.json({
//         Status: "Success",
//         Message: "No active points found",
//         Data: [],
//         Code: 200,
//       });
//     }

//     const activePointIds = activePoints.map((p) => p._id);

//     // Step 2: Build match query for pointtrackrecordModel
//     const match = {
//       point_id: { $in: activePointIds },
//     };

//     if (community_id) {
//       match.community_id = new mongoose.Types.ObjectId(community_id);
//     }

//     if (date) {
//       const start = new Date(date);
//       const end = new Date(date);
//       end.setHours(23, 59, 59, 999);
//       match.marked_date = { $gte: start, $lte: end };
//     }

//     // Step 3: Get all matching records
//     const records = await pointtrackrecordModel.find(match);

//     // Step 4: Merge records with activePoints
//     const result = activePoints.map((point) => {
//       const record = records.find((r) => r.point_id.toString() === point._id.toString());

//       return {
//         marked_by: record?.marked_by || "",
//         point_id: point._id, // This is the point_id you need
//         point_name: point.point_name,
//         community_id: point.community_id, // This is the community_id from pointtrackModel
//         is_marked: record?.is_marked || "not checked",
//         images: record?.images || "",
//         marked_date: record?.marked_date || "",
//       };
//     });

//     return res.json({
//       Status: "Success",
//       Message: "Points fetched successfully",
//       Data: result,
//       Code: 200,
//     });

//   } catch (err) {
//     console.error("Error fetching points:", err);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const getPointsRecord = async (req, res, next) => {
  try {
    const {
      date,
      community_id,
      point_id,
      shift,
      terminology_type,
      sub_terminology_type,
    } = req.query;

    // Step 1: Get active point map entries
    const pointFilter = { isactive: true };

    if (point_id) {
      pointFilter._id = new mongoose.Types.ObjectId(point_id);
    }
    if (terminology_type) {
      pointFilter.terminology_type = terminology_type;
    }
    if (sub_terminology_type) {
      pointFilter.sub_terminology_type = sub_terminology_type;
    }
    if (community_id) {
  pointFilter.community_id = new mongoose.Types.ObjectId(community_id);
}

    const activePoints = await pointtrackModel.find(pointFilter, {
      _id: 1,
      point_name: 1,
      community_id: 1,
    });

    if (activePoints.length === 0) {
      return res.json({
        Status: "Success",
        Message: "No active points found",
        Data: [],
        Code: 200,
      });
    }

    const activePointIds = activePoints.map((p) => p._id);

    // Step 2: Build match query for records
    const match = {
      point_id: { $in: activePointIds },
    };

    if (shift) {
      match.shift = shift;
    }
    if (community_id) {
      match.community_id = new mongoose.Types.ObjectId(community_id);
    }

    // Step 3: Apply date filter (7 AM to next day 7 AM)
    if (date) {
      const startTime = moment
        .tz(date, "Asia/Kuala_Lumpur")
        .startOf("day")
        .add(7, "hours") // 7 AM local
        .utc()
        .toDate();

      const endTime = moment
        .tz(date, "Asia/Kuala_Lumpur")
        .startOf("day")
        .add(1, "day")
        .add(7, "hours") // Next day 7 AM
        .utc()
        .toDate();

      match.marked_date = { $gte: startTime, $lt: endTime };
    }

    // Step 4: Fetch all records for that time range
    const records = await pointtrackrecordModel.find(match);

    // Step 5: Get all unique marked_by IDs
    const markedByIds = [
      ...new Set(
        records
          .map((r) => r.marked_by)
          .filter(Boolean)
          .map((id) => id.toString()),
      ),
    ];

    // Step 6: Fetch employee names
    const employees = await employeeManagementModel.find(
      {
        _id: { $in: markedByIds.map((id) => new mongoose.Types.ObjectId(id)) },
      },
      { _id: 1, staff_name: 1 },
    );

    const employeeMap = {};
    employees.forEach((emp) => {
      employeeMap[emp._id.toString()] = emp.staff_name;
    });

    // Step 7: Combine active points with their records (include unmarked)
    const result = activePoints.map((point) => {
      // Find all records for this point within the date filter
      const pointRecords = records.filter(
        (r) => r.point_id.toString() === point._id.toString(),
      );

      if (pointRecords.length === 0) {
        // No record found — unmarked
        return {
          point_id: point._id,
          point_name: point.point_name,
          community_id: point.community_id,
          is_marked: "not checked",
          marked_by: "",
          marked_by_name: "",
          marked_date: "",
          shift: shift || "",
          images: "",
          offline_date_time: null,
        };
      }

      // If multiple records exist, include all of them
      return pointRecords.map((record) => {
        const markedById = record?.marked_by?.toString() || "";
        return {
          point_id: point._id,
          point_name: point.point_name,
          community_id: point.community_id,
          is_marked: record?.is_marked || "not checked",
          marked_by: markedById,
          marked_by_name: employeeMap[markedById] || "",
          marked_date: record?.marked_date || "",
          shift: record?.shift || "",
          images: record?.images || "",
          offline_date_time: record?.offline_date_time || null,
        };
      });
    });

    // Flatten nested arrays (because of multiple records per point)
    const flatResult = result.flat();

    return res.json({
      Status: "Success",
      Message: "Points fetched successfully",
      Data: flatResult,
      Code: 200,
    });
  } catch (err) {
    console.error("Error fetching points:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { getPointsRecord, createrecord };
