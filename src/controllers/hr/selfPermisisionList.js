const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const selfPermissionList = async (req, res, next) => {
  try {
    const data = await hrService.selfPermissionList(req.query);

    return res.json({
      Status: "Success",
      Message: "List Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { selfPermissionList };
