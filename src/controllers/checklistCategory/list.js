const { checkListCategoryService } = require("../../services/index");
const utils = require("../../utils/index");

const listChecklistCategory = async (req, res, next) => {
  try {
    const data = await checkListCategoryService.listChecklistCategory(
      req.query,
      req.loggedUser
    );

    return res.json({
      Status: "Success",
      Message: "Checklist Category Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listChecklistCategory };
