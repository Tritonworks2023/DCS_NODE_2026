const { houseTypeServce } = require("../../services/index");
const utils = require("../../utils/index");

const deleteHouseType = async (req, res, next) => {
  try {
    const data = await houseTypeServce.deleteHouseType(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.HOUSE_TYPE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteHouseType };
