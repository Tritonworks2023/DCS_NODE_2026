const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const createTerminology = async (req, res, next) => {
  try {
    const data = await terminologyService.createTerminology(req.body);
    console.log("data", data);
    if (data === "Terminology name already exists") {
      return res.status(200).json({
        Status: "Failed",
        Message: "Terminology name already exists",
        Data: {},
        Code: 400,
      });
    }

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_CREATED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log("==========error========or", error);
    next(error);
  }

  // console.log();
};

module.exports = { createTerminology };
