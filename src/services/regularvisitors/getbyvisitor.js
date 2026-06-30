const model = require("../../model/index");
const mongoose = require("mongoose");

const getByVisitorId = async (id) => {
  console.log(id, "================id===================");
  const data = await model.regularVisitorsModel
    .find({
      visitor_id: new mongoose.Types.ObjectId(id),
      is_active: true,
    })
    .sort({ createdAt: -1 });
  console.log(data, "================data===================");
  return data[0] || {};
};
module.exports = { getByVisitorId };
