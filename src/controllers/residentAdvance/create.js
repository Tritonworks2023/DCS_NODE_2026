const { residentAdvanceService } = require("../../services/index");
const utils = require("../../utils/index");

const createAdvance = async (req, res, next) => {
  try {
    const data = await residentAdvanceService.createAdvance(req.body);

    return res.json({
      Status: "Success",
      Message: "Data Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAdvance };
