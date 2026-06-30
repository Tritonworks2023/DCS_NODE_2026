const { houseTypeServce } = require("../../services/index");
const utils = require("../../utils/index");

const getHouseType = async (req, res, next) => {
  try {
    const data = await houseTypeServce.getHouseType(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.HOUSE_TYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getHouseType };
