const { residentAdvanceService } = require("../../services/index");
const utils = require("../../utils/index");

const updateResidentAdv = async (req, res, next) => {
  try {
    const data = await residentAdvanceService.updateResidentAdv(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Data Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateResidentAdv };
