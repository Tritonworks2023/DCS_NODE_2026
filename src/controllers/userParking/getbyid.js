const { userParkingService } = require("../../services/index");
const utils = require("../../utils/index");

const getUserParking = async (req, res, next) => {
  try {
    const data = await userParkingService.getAssignedParking(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Parking Retrieved Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getUserParking };
