const { userTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateUsertype = async (req, res, next) => {
  try {
    const data = await userTypeService.updateUsertype(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USERTYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateUsertype };
