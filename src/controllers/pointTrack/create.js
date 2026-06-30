const mongoose = require("mongoose");
const { qrcodeWithBottomText } = require("../../utils/qrcode"); // adjust the path if needed
const pointtrackModel = require("../../model/pointtrack.model");
const { terminologyById } = require("../../services/terminology");

const Addpoints = async (req, res, next) => {
  try {
    const userInput = req.body;

    // Create point tracking map
    // created_by: { type: String },
    // point_name: { type: String },
    // description: { type: String },
    // community_id: { type: objectId, ref: "community_management" },
    // isactive: { type: Boolean, default: true },
    // qrcode: { type: String },

    const data = await pointtrackModel.create({
      created_by: userInput.created_by,
      community_id: userInput.community_id,
      description: userInput.description,
      point_name: userInput.point_name,
      terminology_type: userInput.terminology_type
        ? userInput.terminology_type
        : "",
      sub_terminology_type: userInput.sub_terminology_type
        ? userInput.sub_terminology_type
        : "",
    });

    // Generate QR code with site and point details
    const qrcode = await qrcodeWithBottomText(data._id.toString());
    console.log("qrcode", qrcode);

    // Update record with QR code
    await pointtrackModel.findOneAndUpdate(
      { _id: data._id },
      { qrcode: qrcode }
    );

    return res.json({
      Status: "Success",
      Message: "points added  Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    req.log.error({ error: err }, "Error while adding point");
  }
};

const getPointsByCommunity = async (req, res, next) => {
  try {
    const { community_id, terminology_type, sub_terminology_type } = req.query;

    if (!community_id) {
      return res.status(400).json({ message: "community_id is required" });
    }
    let filter = {};
    if (terminology_type) {
      filter.terminology_type = terminology_type;
    }
    if (sub_terminology_type) {
      filter.sub_terminology_type = sub_terminology_type;
    }

    const points = await pointtrackModel.find({
      community_id,
      ...filter,
      isactive: true,
    });

    return res.json({
      Status: "Success",
      Message: "Points gets Successfully",
      Data: points,
      Code: 200,
    });
  } catch (err) {
    console.log("Error fetching points:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const Updatepoints = async (req, res, next) => {
  try {
    const { id } = req.params; // point _id
    const userInput = req.body;

    // Build $set object only with provided fields
    const update = {};
    if (userInput.point_name !== undefined)
      update.point_name = userInput.point_name;
    if (userInput.description !== undefined)
      update.description = userInput.description;
    if (userInput.community_id !== undefined)
      update.community_id = userInput.community_id;
    if (userInput.isactive !== undefined) update.isactive = userInput.isactive;
    update.terminology_type = userInput.terminology_type
      ? userInput.terminology_type
      : "";
    update.sub_terminology_type = userInput.sub_terminology_type
      ? userInput.sub_terminology_type
      : "";
    update.sub_terminology_type = userInput.sub_terminology_type
      ? userInput.sub_terminology_type
      : "";

    // Update first (so we know record exists)
    let data = await pointtrackModel.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
    });

    if (!data) {
      return res.json({
        Status: "Failure",
        Message: "Point not found",
        Data: [],
        Code: 404,
      });
    }

    // Regenerate QR code (optional)
    if (userInput.regen_qr === true) {
      const qrcode = await qrcodeWithBottomText(data._id.toString());
      data = await pointtrackModel.findByIdAndUpdate(
        id,
        { $set: { qrcode } },
        { new: true }
      );
    }

    return res.json({
      Status: "Success",
      Message: "Point updated successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    if (next) return next(err);
    return res.json({
      Status: "Failure",
      Message: err.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
};

const Deletepoint = async (req, res, next) => {
  try {
    const { id } = req.params;

    const data = await pointtrackModel.findByIdAndUpdate(
      id,
      { $set: { isactive: false } },
      { new: true }
    );

    if (!data) {
      return res.json({
        Status: "Failure",
        Message: "Point not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Point deleted successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    if (next) return next(err);
    return res.json({
      Status: "Failure",
      Message: err.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
};

const getPoint = async (req, res, next) => {
  try {
    const { id } = req.params;
    // 1️⃣ Check if ID is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({
          Status: "Failure",
          Message: "Point not found",
          Data: [],
          Code: 400,
        });
    }

    const data = await pointtrackModel.findById(id);

    if (!data) {
      return res.json({
        Status: "Failure",
        Message: "Point not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Point Retrived successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    console.log("err", err);
    if (next) return next(err);
    return res.json({
      Status: "Failure",
      Message: err.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
};

module.exports = {
  Addpoints,
  getPointsByCommunity,
  Updatepoints,
  Deletepoint,
  getPoint,
};
