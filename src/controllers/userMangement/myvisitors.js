const { default: mongoose } = require("mongoose");
const { visitorManagementModel } = require("../../model");
const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listMyVisitors = async (req, res, next) => {
  try {
    const data = await userManagementService.listMyVisitors(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};




const listMyVisitorsApproval = async (req, res) => {
  try {
    const { community_id, community_user_id } = req.query;
    const { is_visitor_approved, visitor_id, visitor_entry_time,is_entered,status } = req.body;

    if (!community_id || !community_user_id || !visitor_id) {
      return res.status(400).json({
        Status: "Failed",
        Message: "community_id, community_user_id, and visitor_id are required",
        Code: 400,
      });
    }

    const updateFields = { is_visitor_approved };

    if (visitor_entry_time) {
      updateFields.visitor_entry_time = visitor_entry_time;
    }

      if (status) {
      updateFields.status = status;
    }

      if (is_entered) {
      updateFields.is_entered = is_entered;
    }

    const updateResult = await visitorManagementModel.findOneAndUpdate(
      {
        community_id: new mongoose.Types.ObjectId(community_id),
        community_user_id: new mongoose.Types.ObjectId(community_user_id),
        _id: new mongoose.Types.ObjectId(visitor_id),
      },
      updateFields,
      { new: true }
    );

    if (!updateResult) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Visitor not found",
        Code: 404,
      });
    }

    return res.status(200).json({
      Status: "Success",
      Message: "Visitor approval status updated successfully",
      Data: updateResult,
      Code: 200,
    });

  } catch (err) {
    console.log('err', err);
    console.error("Error updating visitor approval:", err);
    return res.status(500).json({
      Status: "Failed",
      Message: "Internal server error",
      Code: 500,
    });
  }
};



module.exports = { listMyVisitors,listMyVisitorsApproval };
