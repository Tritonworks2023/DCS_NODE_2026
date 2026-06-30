const { visitorCategoryservice } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVisitorCategory = async (req, res, next) => {
  try {
    const data = await visitorCategoryservice.deleteVisitorCategory(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Visitor Category Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVisitorCategory };
