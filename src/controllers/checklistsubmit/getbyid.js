const { checkListSubmitService } = require("../../services/index");
const utils = require("../../utils/index");

const getSubmittedCheckList = async (req, res, next) => {
  try {
    const data = await checkListSubmitService.getSubmittedCheckList(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getSubmittedCheckList };
