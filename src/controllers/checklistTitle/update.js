const { checkListTitleSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const updateCheckListTitle = async (req, res, next) => {
  try {
    const data = await checkListTitleSerivce.updateCheckListTitle(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Title Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCheckListTitle };
