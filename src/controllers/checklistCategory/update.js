const { checkListCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateChecklistCategory = async (req, res, next) => {
  try {
    const data = await checkListCategoryService.updateChecklistCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Category Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateChecklistCategory };
