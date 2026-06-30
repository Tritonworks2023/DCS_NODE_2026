const {
  employeeManagementModel,
  notificationsModel,
} = require("../../model/index");
const { visitorManagementService } = require("../../services/index");

const { enqueueNotification } = require("../../queue/notificationQueue");

const notify = async (req, res, next) => {
  try {
    const { community_id, title, description, image } = req.body;

    const getVisitors = await visitorManagementService.listTimeExceededVisitors(
      req.body
    );

    console.log(getVisitors, "=========getVisitors========");

    for (const element of getVisitors) {
      const employees = await employeeManagementModel.find(
        {
          community_id: element.community_id,
          fb_token: { $exists: true, $ne: null },
          service_name: {
            $in: ["SHIFT INCHARGE", "ASST SHIFT INCHARGE", "TAB"],
          },
        },
        { fb_token: 1 }
      );

      if (!employees.length)
        return res
          .status(400)
          .json({ success: false, message: "No employees found" });

      const notifications = employees.map((u) => ({
        community_id: element.community_id,
        user_id: u._id,
        title: "SECURITY ALERT",
        description:
          "Visitor " +
          element.visitor_name +
          " has exceeded the allowed time limit.",
        image: image || "",
        type: "ALERT",
      }));

      await notificationsModel.insertMany(notifications);

      await Promise.all(
        employees.map((u) =>
          enqueueNotification(
            u,
            "SECURITY ALERT",
            "Visitor " +
              element.visitor_name +
              " has exceeded the allowed time limit.",
            image,
            "ALERT"
          )
        )
      );
    }

    return res.json({
      Status: "Success",
      // totalQueued: employees.length,
      Message: "Notifications queued successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { notify };
