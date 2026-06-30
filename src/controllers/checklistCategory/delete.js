const { checkListCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteChecklistCategory = async (req, res, next) => {
  try {
    const data = await checkListCategoryService.deleteChecklistCategory(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Category Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteChecklistCategory };
