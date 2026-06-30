const model = require("../../model/index");

const deleteTicketComment = async (id) => {
  const data = await model.ticketCommentModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTicketComment };
