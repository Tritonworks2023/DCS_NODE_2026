const { checkListSubmitService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteSubmittedChecklist = async (req, res, next) => {
  try {
    const data = await checkListSubmitService.deleteSubmittedChecklist(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteSubmittedChecklist };
