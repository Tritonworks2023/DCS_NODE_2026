const { sendMessage } = require("../../../helper");
const model = require("../../../model/index");
const { errorMsg } = require("../../../utils");

const service_account = {
  MANAGER: "dcs-maju-468b3-firebase-adminsdk-fbsvc-9549f0fbf3",
  CONNECT: "hive-connect-8a75d-firebase-adminsdk-fbsvc-a4cee211eb",
};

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

// const updateTicketStatusRecord = async (id, payload) => {
//   const isExist = await model.taskModel.findOne({
//     ticket_no: id,
//   });
//   if (!isExist) throw new Error(errorMsg.RECORD_NOT_FOUND_TO_UPDATE);
//   if (isExist) {
//     // const updatedRecord = await model.taskModel.updateOne(
//     //   { ticket_no: isExist.ticket_no },
//     //   {
//     //     $set: {
//     //       status: payload.status,
//     //       comments: payload.comments,
//     //     },
//     //   }
//     // );
//     const updatedRecord = await model.taskModel.findOneAndUpdate({ ticket_no: isExist.ticket_no },{ ...payload });
//     return updatedRecord;
//   }
// };

const updateTicketStatusRecord = async (ticketNo, payload) => {
  console.log(
    ">>>>>>>>>>>>>>>>>>>>>>>>>>>>>UPDATE PAYLOAD:<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    payload,
  );

  // 1️⃣ Find existing ticket
  const oldTicket = await model.taskModel.findOne({ ticket_no: ticketNo });

  if (!oldTicket) {
    throw new Error(errorMsg.RECORD_NOT_FOUND_TO_UPDATE);
  }

  // Store old values for comparison
  const oldStatus = oldTicket.status;
  console.log(
    ">>>>>>>>>>>>>>>>>>oldStatus<<<<<<<<<<<<<<<<<<<<<<<<<",
    oldStatus,
  );
  const oldAssignedTo = oldTicket.assigned_to?.toString();

  // 2️⃣ Update ticket
  const updatedTicket = await model.taskModel.findOneAndUpdate(
    { ticket_no: ticketNo },
    { $set: payload },
    { new: true },
  );

  // 3️⃣ If no change → exit
  if (!updatedTicket) return;

  // -------------------------------
  // 4️⃣ Check STATUS CHANGE
  // -------------------------------
  if (payload.status && payload.status !== oldStatus) {
    console.log(">>>>>>>>>>>>>>>>>>>>STATUS CHANGED<<<<<<<<<<<<<<<<<<<<<<");

    if (updatedTicket.raised_by) {
      const creator = await findUserOrEmployee(updatedTicket.assigned_to);
      console.log("creator", creator);

      if (creator && creator.data.fb_token) {
        const service =
          creator.type === "EMPLOYEE"
            ? service_account.MANAGER
            : service_account.CONNECT;

        const notify = {
          fb_token: creator.data.fb_token,
          title: "📢 Task Status Updated",
          body: `Your task ${updatedTicket.ticket_no} status changed from '${oldStatus}' to '${payload.status}'.`,
        };

        await sendMessage(notify, service);
      }
    }
  }

  // -------------------------------
  // 5️⃣ Check ASSIGNED_TO CHANGE
  // -------------------------------
  if (payload.assigned_to && payload.assigned_to.toString() !== oldAssignedTo) {
    const assignedPerson = await findUserOrEmployee(payload.assigned_to);

    if (assignedPerson && assignedPerson.data.fb_token) {
      const serviceAssigned =
        assignedPerson.type === "EMPLOYEE"
          ? service_account.MANAGER
          : service_account.CONNECT;

      const notifyAssigned = {
        fb_token: assignedPerson.data.fb_token,
        title: "📢 New Task Assigned",
        body: `A task '${updatedTicket.ticket_heading}' has been assigned to you.`,
      };

      await sendMessage(notifyAssigned, serviceAssigned);
    }
  }

  return updatedTicket;
};

module.exports = { updateTicketStatusRecord };
