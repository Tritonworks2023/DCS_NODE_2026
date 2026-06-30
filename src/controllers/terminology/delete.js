const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTerminology = async (req, res, next) => {
  try {
    const data = await terminologyService.deleteTerminology(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTerminology };
