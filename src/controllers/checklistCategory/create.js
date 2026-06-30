const { checkListCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const createChecklistCategory = async (req, res, next) => {
  try {
    const data = await checkListCategoryService.createChecklistCategory(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Category Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChecklistCategory };
