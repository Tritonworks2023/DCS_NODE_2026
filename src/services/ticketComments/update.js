const {
  sendTicketCommentUpdatedMail,
} = require("../../helper/sendTicketCommentMail");
const model = require("../../model/index");

// const updateTicketComment = async (id, payload) => {
//   const data = await model.ticketCommentModel.findOneAndUpdate(
//     { _id: id },
//     { ...payload }
//   );
//   return data;
// };

const updateTicketComment = async (id, payload) => {
  // 🔍 get old comment
  const oldData = await model.ticketCommentModel.findById(id);

  const data = await model.ticketCommentModel.findOneAndUpdate(
    { _id: id },
    { ...payload },
    { new: true }
  );

  if (oldData && payload.comment && oldData.comment !== payload.comment) {
    const ticket = await model.ticketModel.findOne({
      ticket_no: data.ticket_no,
    });

    if (ticket?.raised_by_email) {
      console.log("ticket?.raised_by_email", ticket?.raised_by_email);

      await sendTicketCommentUpdatedMail({
        to: ticket.raised_by_email,
        ticketNo: data.ticket_no,
        oldComment: oldData.comment,
        newComment: payload.comment,
        username: data.username,
        images: payload.image || [], // ✅ REQUIRED
        communityName: "Armanee Terrace Condo",
      });
    }
  }

  return data;
};

module.exports = { updateTicketComment };
