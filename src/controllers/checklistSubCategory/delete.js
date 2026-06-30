const { checkListSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteChecklistSubcategory = async (req, res, next) => {
  try {
    const data = await checkListSubCategoryService.deleteChecklistSubcategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Sub Category Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteChecklistSubcategory };
