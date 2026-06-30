const { houseTypeServce } = require("../../services/index");
const utils = require("../../utils/index");

const updateHouseType = async (req, res, next) => {
  try {
    const data = await houseTypeServce.updateHouseType(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.HOUSE_TYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateHouseType };
