const { checkListSubmitService } = require("../../services/index");
const utils = require("../../utils/index");

const updateSubmittedCheckList = async (req, res, next) => {
  try {
    const data = await checkListSubmitService.updateSubmittedCheckList(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateSubmittedCheckList };
