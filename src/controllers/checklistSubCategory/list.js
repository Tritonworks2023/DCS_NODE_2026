const { checkListSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listChecklistSubCategory = async (req, res, next) => {
  try {
    const data = await checkListSubCategoryService.listChecklistSubCategory(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: " Checklist Sub Category Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listChecklistSubCategory };
