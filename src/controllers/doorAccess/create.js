const { checkListTitleSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const createChecklistTitle = async (req, res, next) => {
  try {
    const data = await checkListTitleSerivce.createChecklistTitle(req.body);

    return res.json({
      Status: "Success",
      Message: "Checklist Title Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChecklistTitle };
