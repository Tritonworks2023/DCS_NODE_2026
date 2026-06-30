const employeeModel = require("./../../model/employee_management.model");
const utils = require("../../utils/index");

const switchEmployeeCommunity = async (req, res, next) => {
  try {
    const data = await employeeModel
      .find(
        {
          phone_number: req.body.phone_number,
          country_code: req.body.country_code,
        },
        { community_id: 1 } // only fetch community_id
      )
      .populate("community_id", "communinity_name");

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_LOGIN_SUCCESS,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { switchEmployeeCommunity };
