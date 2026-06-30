const { checkListTitleSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const listChecklistTitle = async (req, res, next) => {
  try {
    const data = await checkListTitleSerivce.listChecklistTitle(req.query);

    return res.json({
      Status: "Success",
      Message: "Checklist Title Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listChecklistTitle };
