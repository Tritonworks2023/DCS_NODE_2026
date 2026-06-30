const { checkListSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getChecklistSubcategory = async (req, res, next) => {
  try {
    const data = await checkListSubCategoryService.getChecklistSubcategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Sub Category Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getChecklistSubcategory };
