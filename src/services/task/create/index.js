const model = require("../../../model/index");
const moment = require("moment");
const mongoose = require("mongoose");
const { sendMessage, service_account } = require("../../../helper");
const ObjectId = mongoose.Types.ObjectId;

// const service_account = {
//   MANAGER: "dcs-maju-468b3-firebase-adminsdk-fbsvc-9549f0fbf3",
//   CONNECT: "hive-connect-8a75d-firebase-adminsdk-fbsvc-a4cee211eb",
// };

const findUserOrEmployee = async (id) => {
  if (!id) return null;

  // Try Users Table
  let user = await model.userMangemnetModel.findById(id);
  if (user) return { type: "USER", data: user };

  // Try Employees Table
  let employee = await model.employeeManagementModel.findById(id);
  if (employee) return { type: "EMPLOYEE", data: employee };

  return null;
};

const requestTicketMobile = async (payload) => {
  const currentDate = moment();

  const dateTime = currentDate.startOf("D").format();

  const record = await model.taskModel
    .find(
      {
        community_id: new ObjectId(payload.community_id),
        createdAt: { $gte: dateTime },
      },
      {},
      { sort: { createdAt: -1 } },
    )
    .limit(1);

  let count;

  const community = await model.communityManagementModel.findOne({
    _id: payload.community_id,
  });

  // Get first letter of each word and make uppercase
  const initials = community.communinity_name
    .split(" ") // split by spaces
    .map((word) => word[0]) // get first character
    .join("") // combine them
    .toUpperCase(); // ensure uppercase

  if (!payload.ticket_no) {
    if (!record.length) {
      count = "1".padStart(3, "0");
      payload.ticket_no = `${initials}${currentDate.format("YYMMDD")}${count}`;
    } else {
      const lastRecordCount = record[0].ticket_no.slice(-3); // ✅ get last 3 digits
      count = `${Number(lastRecordCount) + 1}`.padStart(3, "0");
      payload.ticket_no = `${initials}${currentDate.format("YYMMDD")}${count}`;
    }
  }

  const createRecord = await model.taskModel.create({
    ...payload,
  });

  if (payload.raised_by) {
    const creator = await findUserOrEmployee(payload.raised_by);
    console.log("CREATOR:", creator);

    if (creator && creator.data.fb_token) {
      // Select correct project
      const service =
        creator.type === "EMPLOYEE"
          ? service_account.MANAGER
          : service_account.CONNECT;

      const notify = {
        fb_token: creator.data.fb_token,
        title: "📢 New Task Created",
        body: `Hi ${
          creator.type === "USER"
            ? creator.data.resident_name
            : creator.data.staff_name
        }, your task '${payload.ticket_heading}' has been created successfully with task number ${payload.ticket_no}.`,
      };

      await sendMessage(notify, service);
    }
  }
  if (payload.assigned_to) {
    const assignedPerson = await findUserOrEmployee(payload.assigned_to);
    console.log("ASSIGNED PERSON:", assignedPerson);

    if (assignedPerson && assignedPerson.data.fb_token) {
      // Select correct project
      const serviceAssigned =
        assignedPerson.type === "EMPLOYEE"
          ? service_account.MANAGER
          : service_account.CONNECT;

      const notifyAssigned = {
        fb_token: assignedPerson.data.fb_token,
        title: "📢 New Task Assigned",
        body: `Hi ${
          assignedPerson.type === "USER"
            ? assignedPerson.data.resident_name
            : assignedPerson.data.staff_name
        }, a new task'${payload.ticket_heading}' has been assigned to you.`,
      };

      await sendMessage(notifyAssigned, serviceAssigned);
    }
  }

  return createRecord;
};

module.exports = { requestTicketMobile };
