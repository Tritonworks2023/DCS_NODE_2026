const { checkListService } = require("../../services/index");
const utils = require("../../utils/index");

const createChecklist = async (req, res, next) => {
  try {
    const data = await checkListService.createChecklist(req.body);

    return res.json({
      Status: "Success",
      Message: "Checklist Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChecklist };
