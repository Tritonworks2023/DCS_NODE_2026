const { userTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const listUserType = async (req, res, next) => {
  try {
    const data = await userTypeService.listUsertype(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USERTYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listUserType };
