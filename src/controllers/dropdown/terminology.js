const { dropDownService } = require("../../services/index");
const utils = require("../../utils/index");

const listTerminologyDropdown = async (req, res, next) => {
  try {
    const data = await dropDownService.listTerminologyDD(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTerminologyDropdown };
