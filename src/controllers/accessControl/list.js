const { accessContrlService } = require("../../services/index");
const utils = require("../../utils/index");

const listAccess = async (req, res, next) => {
  try {
    const data = await accessContrlService.listAccess(req.query);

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
module.exports = { listAccess };
