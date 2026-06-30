const { visitorCategoryservice } = require("../../services/index");
const utils = require("../../utils/index");

const getVisitorcategory = async (req, res, next) => {
  try {
    const data = await visitorCategoryservice.getVisitorcategory(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Visitor Category Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getVisitorcategory };
