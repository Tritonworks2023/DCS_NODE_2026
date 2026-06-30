const { employeeManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listDepartment = async (req, res, next) => {
  try {
    const data = [
      { dept: "MA - MANAGER" },
      { dept: "AC - ACCOUNTANT" },
      { dept: "AD - ADMIN" },
      { dept: "OP - OPERATION" },
    ];

    return res.json({
      Status: "Success",
      Message: "Dept Data",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listDepartment };
