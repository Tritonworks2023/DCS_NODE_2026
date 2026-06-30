const { checkListSubCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createChecklistSubCategory = async (req, res, next) => {
  try {
    const data = await checkListSubCategoryService.createChecklistSubCategory(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Sub Category Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChecklistSubCategory };
