const { visitorCategoryservice } = require("../../services/index");
const utils = require("../../utils/index");

const updateVisitorCategory = async (req, res, next) => {
  try {
    const data = await visitorCategoryservice.updateVisitorCategory(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Visitor Category Updated",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateVisitorCategory };
