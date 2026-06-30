const model = require("../../model/index");

const getTicketComment = async (id) => {
  const data = await model.ticketCommentModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getTicketComment };
