const { houseTypeServce } = require("../../services/index");
const utils = require("../../utils/index");

const listHouseType = async (req, res, next) => {
  try {
    const data = await houseTypeServce.listHouseType(req.query);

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
module.exports = { listHouseType };
