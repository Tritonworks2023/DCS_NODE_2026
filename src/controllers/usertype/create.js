const { userTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const createUsertype = async (req, res, next) => {
  try {
    const data = await userTypeService.createUsertype(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USERTYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createUsertype };
