const { visitorCategoryservice } = require("../../services/index");
const utils = require("../../utils/index");

const listVisitorCategory = async (req, res, next) => {
  try {
    const data = await visitorCategoryservice.listVisitorCategory(req.query);

    return res.json({
      Status: "Success",
      Message: "Visitor Category Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listVisitorCategory };
