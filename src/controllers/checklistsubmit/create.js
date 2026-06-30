const { checkListSubmitService } = require("../../services/index");
const utils = require("../../utils/index");

const createChecklistSubmit = async (req, res, next) => {
  try {
    // console.log(req, "===");
    const data = await checkListSubmitService.createChecklistSubmit(
      req.body,
      req.loggedUser
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Submitted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChecklistSubmit };
