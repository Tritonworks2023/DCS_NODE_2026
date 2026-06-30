const model = require("../../model/index");

const getEmployee = async (query) => {
  const data = await model.employeeManagementModel
    .findOne({
      _id: query.id,
      community_id: query.community_id,
      is_active: true,
    })
    .populate("staff_type community_id");
  return data;
};

const getEmployeeDeatilsMobile = async (query) => {
  const data = await model.employeeManagementModel
    .findOne({
      _id: query,
      is_active: true,
    })
    .populate("staff_type community_id");
  return data;
};

const getEmployeebyid = async (query) => {
  console.log("query>>>>>>>>>>", query);
  const data = await model.employeeManagementModel.findOne({
    _id: query,
    // is_active: true,
  });
  return data;
};

module.exports = { getEmployee, getEmployeeDeatilsMobile, getEmployeebyid };
