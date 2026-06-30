const { accessContrlService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAccess = async (req, res, next) => {
  try {
    const data = await accessContrlService.deleteAccess(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAccess };
