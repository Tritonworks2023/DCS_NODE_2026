const { userTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const getUserType = async (req, res, next) => {
  try {
    const data = await userTypeService.getuserType(req.params.id);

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
module.exports = { getUserType };
