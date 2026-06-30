const { checkListCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const getChecklistCategory = async (req, res, next) => {
  try {
    const data = await checkListCategoryService.getChecklistCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Category Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getChecklistCategory };
