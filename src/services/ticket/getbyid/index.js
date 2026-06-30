const model = require("../../../model/index");

const viewTicket = async (id) => {
  const record = await model.ticketModel
    .find({ ticket_no: id }, {}, { sort: { createdAt: -1 } })
    .populate("category", "type")
    .populate("flat_id", "floor_no flat_no terminology_no")
  //  .populate("raised_by", "resident_name")
    .populate("updated_by", "staff_name")
    .populate("assigned_user_type")
    .populate("assigned_user_designation")
    .populate("assigned_to");
  return record;
};

module.exports = { viewTicket };
