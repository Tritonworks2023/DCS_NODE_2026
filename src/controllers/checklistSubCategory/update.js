const { checkListSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const updateChecklistSubcategory = async (req, res, next) => {
  try {
    const data = await checkListSubCategoryService.updateChecklistSubcategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Sub Category Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateChecklistSubcategory };
