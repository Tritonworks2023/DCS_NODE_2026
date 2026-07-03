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

  // Fetch last ticket created today
  const record = await model.ticketModel
    .find(
      {
        community_id: new ObjectId(payload.community_id),
        createdAt: { $gte: dateTime },
        email_generated: false,
      },
      {},
      { sort: { createdAt: -1 } },
    )
    .limit(1);

  // Get prefix (initials of community name)
  const community = await model.communityManagementModel.findById(
    payload.community_id,
  );

  const initials = community.communinity_name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  // Generate ticket number
  if (!payload.ticket_no) {
    let count;

    if (!record.length) {
      count = "1".padStart(3, "0");
    } else {
      const lastCount = record[0].ticket_no.slice(-3);
      count = String(Number(lastCount) + 1).padStart(3, "0");
    }

    payload.ticket_no = `${initials}${currentDate.format("YYMMDD")}${count}`;
  }

  // Create ticket
  const createRecord = await model.ticketModel.create({ ...payload });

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
        title: "📢 New Ticket Created",
        body: `Hi ${
          creator.type === "USER"
            ? creator.data.resident_name
            : creator.data.staff_name
        }, your ticket '${
          payload.ticket_heading
        }' has been created successfully with ticket number ${
          payload.ticket_no
        }.`,
      };

      await sendMessage(notify, service);

      // if (creator?.data?.email) {
      //   await sendTicketCreatedMail({
      //     to: creator.data.email,
      //     ticket: createRecord,
      //     communityName: community.communinity_name,
      //   });
      // }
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
        title: "📢 New Ticket Assigned",
        body: `Hi ${
          assignedPerson.type === "USER"
            ? assignedPerson.data.resident_name
            : assignedPerson.data.staff_name
        }, a new ticket '${payload.ticket_heading}' has been assigned to you.`,
      };

      await sendMessage(notifyAssigned, serviceAssigned);

      // if (assignedPerson?.data?.email) {
      //   await sendTicketCreatedMail({
      //     to: assignedPerson.data.email,
      //     ticket: createRecord,
      //     communityName: community.communinity_name,
      //   });
      // }
    }
  }

  return createRecord;
};

module.exports = { requestTicketMobile };
