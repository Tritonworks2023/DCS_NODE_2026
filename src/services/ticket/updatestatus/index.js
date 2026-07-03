const { sendMessage } = require("../../../helper");
const {
  sendTicketStatusUpdatedMail,
} = require("../../../helper/sendTicketStatusUpdatedMail");
const model = require("../../../model/index");
const { errorMsg } = require("../../../utils");

// const updateTicketStatusRecord = async (id, payload) => {
//   console.log('payload', payload)
//   const isExist = await model.ticketModel.findOne({
//     ticket_no: id,
//   });
//   if (!isExist) throw new Error(errorMsg.RECORD_NOT_FOUND_TO_UPDATE);
//   if (isExist) {
//     // const updatedRecord = await model.ticketModel.updateOne(
//     //   { ticket_no: isExist.ticket_no },
//     //   {
//     //     $set: {
//     //       status: payload.status,
//     //       comments: payload.comments,
//     //     },
//     //   }
//     // );
//     const updatedRecord = await model.ticketModel.findOneAndUpdate({ ticket_no: isExist.ticket_no },{ ...payload });
//     return updatedRecord;
//   }
// };

// const updateTicketStatusRecord = async (id, payload) => {
//   console.log('>>>>>>>>>>>>>>>>>>>payload<<<<<<<<<<<<<<<<<<<<<<<', payload);

//   const isExist = await model.ticketModel.findOne({ ticket_no: id });
//   console.log('>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>isExist<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<', isExist)
//   if (!isExist) {
//     throw new Error(errorMsg.RECORD_NOT_FOUND_TO_UPDATE);
//   }

//   const updatedRecord = await model.ticketModel.findOneAndUpdate(
//     { ticket_no: id },
//     { $set: payload },
//     { new: true }
//   );

//   return updatedRecord;
// };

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

const updateTicketStatusRecord = async (ticketNo, payload) => {
  console.log(
    ">>>>>>>>>>>>>>>>>>>>>>>>>>>>>UPDATE PAYLOAD:<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<",
    payload,
  );

  if (payload.raised_by === "") payload.raised_by = null;

  // 1️⃣ Find existing ticket
  const oldTicket = await model.ticketModel.findOne({ ticket_no: ticketNo });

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
  const updatedTicket = await model.ticketModel.findOneAndUpdate(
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
          title: "📢 Ticket Status Updated",
          body: `Your ticket ${updatedTicket.ticket_no} status changed from '${oldStatus}' to '${payload.status}'.`,
        };

        await sendMessage(notify, service);
      }
    }

    if (
      updatedTicket.raised_by_email &&
      oldStatus &&
      oldStatus !== updatedTicket.status
    ) {
      let updatedByName = "";
      if (updatedTicket.updated_by) {
        const updatedBy = await findUserOrEmployee(
          updatedTicket.updated_by.toString(),
        );
        console.log(
          ">>>>>>>>>>>>>>>>>>>>>>>updatedBy<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<,",
          updatedBy,
        );

        if (updatedBy) {
          if (updatedBy.type === "USER") {
            updatedByName = updatedBy.data.resident_name;
          } else if (updatedBy.type === "EMPLOYEE") {
            updatedByName = updatedBy.data.staff_name;
          }
        }
      }

      await sendTicketStatusUpdatedMail({
        to: updatedTicket.raised_by_email,
        ticket: updatedTicket, // ✅ FIX
        oldStatus,
        communityName: "Armanee Terrace Condo",
        updatedByName,
      });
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
        title: "📢 New Ticket Assigned",
        body: `A ticket '${updatedTicket.ticket_heading}' has been assigned to you.`,
      };

      await sendMessage(notifyAssigned, serviceAssigned);
    }
  }

  return updatedTicket;
};

module.exports = { updateTicketStatusRecord };
