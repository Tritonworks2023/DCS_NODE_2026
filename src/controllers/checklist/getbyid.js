const { checkListService } = require("../../services/index");
const utils = require("../../utils/index");

const getCheckList = async (req, res, next) => {
  try {
    const data = await checkListService.getCheckList(req.params.id);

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
module.exports = { getCheckList };
