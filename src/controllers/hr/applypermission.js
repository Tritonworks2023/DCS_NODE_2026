const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const applyPermission = async (req, res, next) => {
  try {
    const data = await hrService.applyPermission(req.body);

    return res.json({
      Status: "Success",
      Message: "Permission Applied Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { applyPermission };
