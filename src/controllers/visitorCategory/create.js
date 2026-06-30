const { visitorCategoryservice } = require("../../services/index");
const utils = require("../../utils/index");

const createVisitorCategory = async (req, res, next) => {
  try {
    const data = await visitorCategoryservice.createVisitorCategory(req.body);

    return res.json({
      Status: "Success",
      Message: "Visitor Category Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createVisitorCategory };
