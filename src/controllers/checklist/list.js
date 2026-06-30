const { checkListService } = require("../../services/index");
const utils = require("../../utils/index");

const listChecklist = async (req, res, next) => {
  try {
    const data = await checkListService.listChecklist(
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
module.exports = { listChecklist };
