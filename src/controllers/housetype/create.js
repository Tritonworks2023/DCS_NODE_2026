const { houseTypeServce } = require("../../services/index");
const utils = require("../../utils/index");

const createHouseType = async (req, res, next) => {
  try {
    const data = await houseTypeServce.createHouseType(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.HOUSE_TYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createHouseType };
