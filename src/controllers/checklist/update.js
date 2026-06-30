const { checkListService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCheckList = async (req, res, next) => {
  try {
    const data = await checkListService.updateCheckList(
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
module.exports = { updateCheckList };
