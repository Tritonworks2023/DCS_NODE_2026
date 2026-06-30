const { checkListTitleSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const getCheckListTitle = async (req, res, next) => {
  try {
    const data = await checkListTitleSerivce.getCheckListTitle(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Checklist Title Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getCheckListTitle };
