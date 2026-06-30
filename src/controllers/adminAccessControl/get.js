const { adminAccessControlService } = require("../../services/index");
const utils = require("../../utils/index");

const getAccessByid = async (req, res, next) => {
  try {
    const data = await adminAccessControlService.getAccessById(req.params.id);

    if (!data) {
      return res.json({
        Status: "Failure",
        Message: "No access control found",
        Data: {},
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getAccessByid };
