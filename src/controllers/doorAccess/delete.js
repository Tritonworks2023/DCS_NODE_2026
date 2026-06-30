const { checkListTitleSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const deleteChecklistTitle = async (req, res, next) => {
  try {
    const data = await checkListTitleSerivce.deleteChecklistTitle(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Title Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteChecklistTitle };
