const model = require("../../model/index");

const getVisitorByIC = async (query) => {
  const data = await model.visitorManagementModel.findOne({
    community_id: query.community_id,
    $or: [
      { visitor_ic: query.ic },
      { visitor_phone_no: query.ic },
      { visitor_vehicle_no: query.ic },
    ],
    is_active: true,
  });
  return data;
};
module.exports = { getVisitorByIC };
