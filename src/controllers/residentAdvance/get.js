const { residentAdvanceService } = require("../../services/index");
const utils = require("../../utils/index");

const getResidentAdv = async (req, res, next) => {
  try {
    const data = await residentAdvanceService.getResidentAdv(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Data Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getResidentAdv };
