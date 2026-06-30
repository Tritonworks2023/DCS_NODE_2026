const model = require("../../model/index");

const getBill = async (id) => {
  const data = await model.billModel
    .findOne({
      _id: id,
      is_active: true,
    })
    // .populate("flat_id", "terminology_no floor_no flat_no")
    .populate("bill_type_id", "type")
    .populate("user_id", "resident_name");
  return data;
};
module.exports = { getBill };
