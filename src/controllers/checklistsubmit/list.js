const { checkListSubmitService } = require("../../services/index");
const utils = require("../../utils/index");

const listSubmittedChecklist = async (req, res, next) => {
  try {
    const data = await checkListSubmitService.listSubmittedChecklist(
      req.query,
      req.loggedUser
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSubmittedChecklist };
