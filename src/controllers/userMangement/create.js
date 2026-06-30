const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createUser = async (req, res, next) => {
  try {
    req.body.parking_slot_id = null
    const data = await userManagementService.createUser(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createUser };
