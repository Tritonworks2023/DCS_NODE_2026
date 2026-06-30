const { residentAdvanceService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteResidentAdv = async (req, res, next) => {
  try {
    const data = await residentAdvanceService.deleteResidentAdv(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Data Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteResidentAdv };
