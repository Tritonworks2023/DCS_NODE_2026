const {
  sendTicketCommentCreatedMail,
} = require("../../helper/sendTicketCommentMail");
const model = require("../../model/index");

const createTicketComment = async (payload) => {
  const data = await model.ticketCommentModel.create({ ...payload });
  const get_images = await model.ticketCommentModel
    .findOne({ ticket_no: payload.ticket_no })
    .sort({ createdAt: -1 });

  console.log(
    "????????????????????????????????????????get_images//////////////////////////////////",
    get_images
  );

  const ticket = await model.ticketModel.findOne({
    ticket_no: payload.ticket_no,
  });

  console.log("ticket", ticket);

  if (ticket?.raised_by_email) {
    console.log(
      "ticket?.raised_by_email>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",
      ticket?.raised_by_email
    );
    await sendTicketCommentCreatedMail({
      to: ticket.raised_by_email,
      ticketNo: payload.ticket_no,
      comment: payload.comment,
      images: get_images.image || [],
      username: payload.username,
      communityName: "Armanee Terrace Condo",
      date: get_images.createdAt,
    });
  }

  return data;
};
module.exports = { createTicketComment };
